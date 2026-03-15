import { useState } from 'react'
import { motion } from 'framer-motion'
import {
    Upload,
    CheckCircle2,
    TrendingUp,
    MapPin,
    Wallet,
    Clock,
    ArrowUpRight
} from 'lucide-react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

const data = [
    { name: 'Mon', price: 4200 },
    { name: 'Tue', price: 4350 },
    { name: 'Wed', price: 4100 },
    { name: 'Thu', price: 4400 },
    { name: 'Fri', price: 4600 },
    { name: 'Sat', price: 4800 },
    { name: 'Sun', price: 4750 },
];

const FarmerDashboard = () => {
    const [step, setStep] = useState(1); // 1: Upload, 2: Grading, 3: Deal, 4: Escrow
    const [isUploading, setIsUploading] = useState(false);
    const [aiData, setAiData] = useState<{ quality: string, confidence: string, estimatedValue: number } | null>(null);
    const [marketData, setMarketData] = useState<{ predictedPrice: number, trend: string, bestMarket: string } | null>(null);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);

    const nextStep = () => setStep(s => s + 1);

    const handleUpload = async () => {
        setIsUploading(true);
        try {
            // Mock AI Grade API Call
            const gradeRes = await fetch('http://localhost:5000/api/ai/grade', { method: 'POST' });
            const gradeData = await gradeRes.json();
            setAiData(gradeData);

            // Mock Market Prediction API Call
            const predictRes = await fetch('http://localhost:5000/api/ai/predict', { method: 'POST' });
            const predictData = await predictRes.json();
            setMarketData(predictData);

            setStep(2);
        } catch (error) {
            console.error("AI Error:", error);
            // Fallback for demo if backend is not running
            setAiData({ quality: 'Grade A', confidence: '98.4', estimatedValue: 44.5 });
            setMarketData({ predictedPrice: 46, trend: 'Up', bestMarket: 'Nagpur APMC Market' });
            setStep(2);
        } finally {
            setIsUploading(false);
        }
    };

    const handleAcceptDeal = async () => {
        try {
            const token = localStorage.getItem('token');
            if(token) {
                 await fetch('http://localhost:5000/api/farmer/produce', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'x-auth-token': token
                    },
                    body: JSON.stringify({
                        name: 'Oranges',
                        quantity: 1000,
                        pricePerKg: aiData?.estimatedValue || 45,
                        location: 'Farm Hub',
                        aiGrade: aiData?.quality || 'Grade A',
                        marketSuggestion: marketData?.bestMarket || 'Nagpur APMC Market'
                    })
                });
            }
        } catch (error) {
            console.error(error);
        }
        nextStep();
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>Farmer Portal</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your produce and secure your payments.</p>
                </div>
                <div className="glass" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Wallet size={18} color="var(--accent-orange)" />
                    <div>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Available Balance</p>
                        <p style={{ fontWeight: 700 }}>42.85 MATIC</p>
                    </div>
                </div>
            </header>

            <div className="dashboard-grid">
                {/* Left Column: Actions */}
                <div style={{ gridColumn: 'span 7', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass" style={{ padding: '2.5rem', textAlign: 'center' }}>
                            <div style={{
                                width: '64px',
                                height: '64px',
                                background: 'rgba(249,115,22,0.08)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <Upload size={32} color="var(--accent-orange)" />
                            </div>
                            <h2 style={{ marginBottom: '1rem' }}>Upload Your Produce</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                Capture high-quality images of your oranges. Our AI will grade them instantly based on skin quality and size.
                            </p>
                            <label
                                style={{
                                    background: 'var(--accent-orange)',
                                    color: 'white',
                                    padding: '1rem 2.5rem',
                                    borderRadius: '12px',
                                    fontWeight: 600,
                                    fontSize: '1rem',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    cursor: isUploading ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {isUploading ? 'Analyzing...' : 'Upload Image'}
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    style={{ display: 'none' }} 
                                    onChange={(e) => {
                                        if(e.target.files && e.target.files[0]) {
                                            setUploadedImage(URL.createObjectURL(e.target.files[0]));
                                            handleUpload();
                                        }
                                    }} 
                                    disabled={isUploading}
                                />
                            </label>
                        </motion.div>
                    )}

                    {step >= 2 && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass" style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CheckCircle2 color="#10b981" /> AI Grading Result
                                </h3>
                                <span className="glass" style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', borderColor: '#10b981', color: '#10b981' }}>Verified</span>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                <div style={{
                                    width: '120px',
                                    height: '120px',
                                    borderRadius: '12px',
                                    background: `url("${uploadedImage || 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=200&q=80'}")`,
                                    backgroundSize: 'cover',
                                    border: '2px solid var(--accent-orange)'
                                }} />
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Detected Quality</p>
                                    <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-orange)' }}>{aiData?.quality || 'Grade A'}</p>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Confidence: {aiData?.confidence || '98.4'}%</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Estimated Value</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>₹{aiData?.estimatedValue || 44.50} / kg</p>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <MapPin size={20} color="var(--accent-orange)" /> Market Suggestion
                            </h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{marketData?.bestMarket || 'Nagpur APMC Market'}</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Predicted Price: ₹{marketData?.predictedPrice || 46} | Trend: {marketData?.trend || 'Up'}</p>
                                </div>
                                <button
                                    onClick={handleAcceptDeal}
                                    className="glow-pulse"
                                    style={{
                                        background: 'var(--accent-orange)',
                                        color: 'white',
                                        padding: '0.75rem 1.5rem',
                                        borderRadius: '10px',
                                        fontWeight: 600
                                    }}
                                >
                                    Accept Deal
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step >= 3 && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '2rem' }}>
                            <h3 style={{ marginBottom: '2rem' }}>Escrow Contract Status</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                                {/* Timeline Line */}
                                <div style={{
                                    position: 'absolute',
                                    top: '15px',
                                    left: '0',
                                    right: '0',
                                    height: '2px',
                                    background: '#e2e8f0',
                                    zIndex: 0
                                }} />

                                <TimelineItem label="Buyer Deposit" status="complete" icon={<CheckCircle2 size={16} />} active={step >= 3} />
                                <TimelineItem label="In Transit" status={step === 3 ? 'active' : 'complete'} icon={<Clock size={16} />} active={step >= 3} />
                                <TimelineItem label="Delivered" status="pending" icon={<MapPin size={16} />} active={step >= 4} />
                                <TimelineItem label="Paid" status="pending" icon={<Wallet size={16} />} active={step >= 5} />
                            </div>

                            {step === 3 && (
                                <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: 'rgba(249,115,22,0.04)', borderRadius: '12px', border: '1px dashed var(--accent-orange)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <p style={{ fontSize: '0.9rem' }}>Funds Locked in Smart Contract: <b>₹{(aiData?.estimatedValue || 45) * 1000}</b></p>
                                        <button onClick={nextStep} style={{ color: 'var(--accent-orange)', fontWeight: 600, fontSize: '0.9rem' }}>Confirm Delivery</button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                </div>

                {/* Right Column: Intelligence */}
                <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    <div className="glass" style={{ padding: '1.5rem', height: '350px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <TrendingUp size={18} color="var(--accent-orange)" /> 7-Day Forecast
                            </h3>
                            <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center' }}>
                                <ArrowUpRight size={14} /> +8.2%
                            </span>
                        </div>
                        <div style={{ height: '240px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: 'var(--text-secondary)', fontSize: 10 }}
                                    />
                                    <YAxis
                                        hide
                                        domain={['dataMin - 500', 'dataMax + 500']}
                                    />
                                    <Tooltip
                                        contentStyle={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ color: 'var(--accent-orange)' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="price"
                                        stroke="var(--accent-orange)"
                                        strokeWidth={3}
                                        dot={{ r: 4, fill: 'var(--accent-orange)', strokeWidth: 0 }}
                                        activeDot={{ r: 6, stroke: 'white', strokeWidth: 2 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1rem' }}>
                            Market Stress Index: <b>Low (12.4%)</b> - Safe to sell.
                        </p>
                    </div>

                    <div className="glass" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <TrendingUp size={18} color="#10b981" /> Profit Optimizer
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Market A Price</span>
                                <span>₹46.00</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Transport Cost</span>
                                <span style={{ color: '#ef4444' }}>-₹2.50</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Spoilage Risk</span>
                                <span style={{ color: '#f59e0b' }}>-₹1.20</span>
                            </div>
                            <div style={{ height: '1px', background: 'var(--glass-border)' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                                <span>Net Profit/kg</span>
                                <span style={{ color: '#10b981' }}>₹42.30</span>
                            </div>
                            <div style={{ 
                                marginTop: '0.5rem',
                                padding: '0.5rem',
                                background: 'rgba(16, 185, 129, 0.1)',
                                borderRadius: '6px',
                                border: '1px solid rgba(16, 185, 129, 0.2)',
                                fontSize: '0.75rem',
                                textAlign: 'center',
                                color: '#10b981'
                            }}>
                                Best option identified for Nagpur Hub
                            </div>
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Recent History</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <HistoryItem date="Feb 24" qty="1.2 Tons" price="₹52,000" status="Paid" />
                            <HistoryItem date="Feb 18" qty="0.8 Tons" price="₹38,200" status="Paid" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

const TimelineItem = ({ label, status, icon, active }: { label: string, status: string, icon: any, active: boolean }) => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        zIndex: 1,
        opacity: active ? 1 : 0.4
    }}>
        <div style={{
            width: '32px',
            height: '32px',
            background: status === 'complete' ? '#10b981' : (status === 'active' ? 'var(--accent-orange)' : '#e2e8f0'),
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: status === 'active' ? '0 0 15px var(--accent-orange-glow)' : 'none'
        }}>
            {icon}
        </div>
        <span style={{ fontSize: '0.7rem', fontWeight: 600 }}>{label}</span>
    </div>
)

const HistoryItem = ({ date, qty, price, status }: any) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{qty} - {date}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Quality: Grade B+</p>
        </div>
        <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{price}</p>
            <p style={{ fontSize: '0.75rem', color: '#10b981' }}>{status}</p>
        </div>
    </div>
)

export default FarmerDashboard
