import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, ShieldCheck, Map as MapIcon, Layers } from 'lucide-react'

interface LandingProps {
    onLaunch: () => void;
}

const Landing = ({ onLaunch }: LandingProps) => {
    return (
        <div style={{ padding: '0 2rem' }}>
            {/* Hero Section */}
            <section style={{
                minHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, rgba(249, 115, 22, 0.05) 0%, transparent 70%)'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={{
                        color: 'var(--accent-orange)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '1rem',
                        display: 'block'
                    }}>
                        Autonomous Market Stabilization
                    </span>
                    <h1 style={{
                        fontSize: 'max(4vw, 3rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                        letterSpacing: '-1px'
                    }}>
                        Preventing Price Crashes.<br />
                        <span style={{ color: 'var(--accent-orange)' }}>Guaranteeing Farmer Payments.</span>
                    </h1>
                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '700px',
                        margin: '0 auto 2.5rem',
                        lineHeight: 1.6
                    }}>
                        OrangeChain leverages AI market intelligence and Web3 Smart Escrows to secure agricultural supply chains.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button
                            onClick={onLaunch}
                            className="glow-pulse"
                            style={{
                                background: 'var(--accent-orange)',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '50px',
                                fontWeight: 600,
                                fontSize: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                transition: 'transform 0.2s ease',
                                boxShadow: '0 4px 6px -1px rgba(249, 115, 22, 0.2)'
                            }}
                        >
                            Launch Control Panel <ArrowRight size={18} />
                        </button>
                        <button
                            style={{
                                background: '#f1f5f9',
                                color: 'var(--text-primary)',
                                padding: '1rem 2rem',
                                borderRadius: '50px',
                                fontWeight: 600,
                                fontSize: '1rem',
                                border: '1px solid var(--glass-border)',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            View Live Market Intelligence
                        </button>
                    </div>
                </motion.div>

                {/* Animated Map Representation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="glass"
                    style={{
                        marginTop: '4rem',
                        width: '100%',
                        maxWidth: '1000px',
                        height: '400px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <div style={{ width: '8px', height: '8px', background: 'var(--accent-orange)', borderRadius: '50%' }} className="glow-pulse" />
                            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>LIVE SUPPLY ROUTES: MAHARASHTRA</span>
                        </div>
                    </div>
                    {/* Map Simulation */}
                    <svg width="100%" height="100%" viewBox="0 0 1000 400" style={{ opacity: 0.4 }}>
                        <path d="M200,300 Q400,100 800,200" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeDasharray="5,5" />
                        <path d="M150,150 Q500,350 850,250" fill="none" stroke="var(--accent-orange)" strokeWidth="1" strokeDasharray="10,5" />
                        <circle cx="200" cy="300" r="4" fill="var(--accent-orange)" />
                        <circle cx="800" cy="200" r="4" fill="var(--accent-orange)" />
                        <circle cx="150" cy="150" r="4" fill="var(--accent-orange)" />
                        <circle cx="850" cy="250" r="4" fill="var(--accent-orange)" />
                        <motion.circle
                            r="6"
                            fill="var(--accent-orange)"
                            animate={{
                                cx: [200, 800],
                                cy: [300, 200]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                    </svg>
                    <div style={{ position: 'absolute', bottom: '20px', right: '20px', display: 'flex', gap: '2rem', background: 'rgba(255,255,255,0.9)', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <div style={{ textAlign: 'left' }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>142.5k</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>TONS TRANSACTED</p>
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>+12.4%</p>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>PRICE STABILITY</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Stats / Badges */}
            <section style={{ padding: '4rem 0', display: 'flex', justifyContent: 'center', gap: '4rem', opacity: 0.7 }}>
                <Badge icon={<Layers size={16} />} text="Polygon L2" />
                <Badge icon={<BarChart3 size={16} />} text="AI Forecasting" />
                <Badge icon={<ShieldCheck size={16} />} text="Atomic Escrow" />
                <Badge icon={<MapIcon size={16} />} text="Real-time Logistics" />
            </section>
        </div>
    )
}

const Badge = ({ icon, text }: { icon: any, text: string }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
        {icon}
        <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px' }}>{text}</span>
    </div>
)

export default Landing
