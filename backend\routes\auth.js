import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// ─── Auth Middleware ───────────────────────────────────────────────────────────
export const authMiddleware = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretKey');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// ─── In-Memory Fallback Store (when MongoDB is offline) ───────────────────────
const inMemoryUsers = [];

function generateToken(user) {
  const payload = { user: { id: user.id, role: user.role } };
  return jwt.sign(payload, process.env.JWT_SECRET || 'secretKey', { expiresIn: 360000 });
}

// ─── Register ─────────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Please provide name, email and password.' });
    }

    // Try MongoDB first
    try {
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ msg: 'User already exists' });

      user = new User({ name, email, password, role });
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
      await user.save();

      const token = generateToken({ id: user.id, role: user.role });
      return res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
    } catch (dbErr) {
      // MongoDB unavailable — use in-memory store
      console.warn('[Auth] MongoDB unavailable, using in-memory store for register.');

      const existing = inMemoryUsers.find(u => u.email === email);
      if (existing) return res.status(400).json({ msg: 'User already exists' });

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password: hashedPassword,
        role: role || 'farmer',
        trustScore: 100,
      };
      inMemoryUsers.push(newUser);

      const token = generateToken(newUser);
      return res.json({ token, user: { id: newUser.id, name: newUser.name, role: newUser.role, email: newUser.email } });
    }
  } catch (err) {
    console.error('[Auth] Register error:', err.message);
    return res.status(500).json({ msg: 'Server error. Please try again.' });
  }
});

// ─── Login ────────────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: 'Please provide email and password.' });
    }

    // Try MongoDB first
    try {
      let user = await User.findOne({ email });
      if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

      const token = generateToken({ id: user.id, role: user.role });
      return res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
    } catch (dbErr) {
      // MongoDB unavailable — use in-memory store
      console.warn('[Auth] MongoDB unavailable, using in-memory store for login.');

      const user = inMemoryUsers.find(u => u.email === email);
      if (!user) return res.status(400).json({ msg: 'No account found. Please Sign Up first.' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

      const token = generateToken(user);
      return res.json({ token, user: { id: user.id, name: user.name, role: user.role, email: user.email } });
    }
  } catch (err) {
    console.error('[Auth] Login error:', err.message);
    return res.status(500).json({ msg: 'Server error. Please try again.' });
  }
});

// ─── Get Current User ─────────────────────────────────────────────────────────
router.get('/me', authMiddleware, async (req, res) => {
  try {
    try {
      const user = await User.findById(req.user.id).select('-password');
      if (user) return res.json(user);
    } catch (_) { /* fall through to in-memory */ }

    const user = inMemoryUsers.find(u => u.id === req.user.id);
    if (user) {
      const { password, ...safeUser } = user;
      return res.json(safeUser);
    }
    return res.status(404).json({ msg: 'User not found' });
  } catch (err) {
    console.error('[Auth] Me error:', err.message);
    return res.status(500).json({ msg: 'Server error.' });
  }
});

export default router;
