import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Sparkles, LogIn, UserPlus } from 'lucide-react';

interface AuthProps {
  onSuccess: () => void;
}

const Auth = ({ onSuccess }: AuthProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'farmer' | 'buyer'>('farmer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const url = `http://localhost:5000/api/auth/${isLogin ? 'login' : 'register'}`;
    const payload = isLogin ? { email, password } : { name, email, password, role };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.msg || 'Authentication failed');

      login(data.user, data.token);
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at center, rgba(255,107,0,0.1) 0%, transparent 70%)'
    }}>
      <div className="glass glow-pulse" style={{
        width: '100%',
        maxWidth: '400px',
        padding: '2.5rem',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '48px', height: '48px',
            background: 'var(--accent-orange)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px var(--accent-orange-glow)'
          }}>
            <Shield size={24} color="white" />
          </div>
        </div>

        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back' : 'Join OrangeChain'}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
          {isLogin ? 'Access your autonomous market portal' : 'Start trading with AI assistance'}
        </p>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#ef4444',
            padding: '0.75rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            fontSize: '0.85rem'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%', padding: '0.75rem 1rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px', color: 'white',
                  outline: 'none', transition: 'all 0.3s ease'
                }}
              />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  style={{
                    flex: 1, padding: '0.75rem',
                    background: role === 'farmer' ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${role === 'farmer' ? 'var(--accent-orange)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '8px', color: role === 'farmer' ? 'var(--accent-orange)' : 'var(--text-secondary)',
                    fontWeight: 600, transition: 'all 0.2s'
                  }}
                >
                  Farmer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  style={{
                    flex: 1, padding: '0.75rem',
                    background: role === 'buyer' ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${role === 'buyer' ? 'var(--accent-orange)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '8px', color: role === 'buyer' ? 'var(--accent-orange)' : 'var(--text-secondary)',
                    fontWeight: 600, transition: 'all 0.2s'
                  }}
                >
                  Buyer
                </button>
              </div>
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%', padding: '0.75rem 1rem',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px', color: 'white',
              outline: 'none'
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%', padding: '0.75rem 1rem',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px', color: 'white',
              outline: 'none'
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '0.875rem',
              background: 'var(--accent-orange)',
              color: 'white', border: 'none', borderRadius: '8px',
              fontWeight: 600, fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              marginTop: '0.5rem'
            }}
          >
            {loading ? <Sparkles className="glow-pulse" size={18} /> : (isLogin ? <LogIn size={18} /> : <UserPlus size={18} />)}
            {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={{
              color: 'var(--accent-orange)',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
