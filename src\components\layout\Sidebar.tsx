import {
    LayoutDashboard,
    ShoppingBag,
    Radio,
    Wallet,
    Rocket,
    Settings,
    ShieldCheck,
    LogOut
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
    const { logout, user } = useAuth()

    const menuItems = [
        { id: 'farmer', label: 'Farmer Portal', icon: LayoutDashboard, color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.3)' },
        { id: 'buyer', label: 'Buyer Market', icon: ShoppingBag, color: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.08)', border: 'rgba(14, 165, 233, 0.3)' },
        { id: 'mission', label: 'Mission Control', icon: Radio, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.08)', border: 'rgba(239, 68, 68, 0.3)' },
        { id: 'wallet', label: 'Escrow Wallet', icon: Wallet, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)', border: 'rgba(139, 92, 246, 0.3)' },
    ]

    return (
        <aside className="glass" style={{
            width: 'var(--sidebar-width)',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 100,
            padding: '2rem 1.5rem',
            borderRadius: 0,
            borderRight: '1px solid var(--glass-border)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    background: 'var(--accent-orange)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 15px var(--accent-orange-glow)'
                }}>
                    <Rocket size={18} color="white" />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
                    Orange<span style={{ color: 'var(--accent-orange)' }}>Chain</span>
                </h2>
            </div>

            <nav style={{ flex: 1 }}>
                <p style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem',
                    letterSpacing: '1px'
                }}>
                    Operations
                </p>
                <ul style={{ listStyle: 'none' }}>
                    {menuItems.map((item) => (
                        <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                            <button
                                onClick={() => setActiveTab(item.id)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '10px',
                                    color: activeTab === item.id ? item.color : 'var(--text-secondary)',
                                    background: activeTab === item.id ? item.bg : 'transparent',
                                    border: activeTab === item.id ? `1px solid ${item.border}` : '1px solid transparent',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                                <span style={{ fontWeight: activeTab === item.id ? 600 : 400 }}>{item.label}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: '#f8fafc', borderRadius: '8px' }}>
                   <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--accent-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', fontSize: '0.8rem' }}>
                       {user?.name?.charAt(0) || 'U'}
                   </div>
                   <div style={{ flex: 1, overflow: 'hidden' }}>
                       <p style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.name || 'User'}</p>
                       <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{user?.role || 'User'}</p>
                   </div>
                </div>

                <div className="glass" style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <ShieldCheck size={14} color="#10b981" />
                        <span style={{ fontSize: '0.75rem', color: '#10b981' }}>Network Stable</span>
                    </div>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                        Polygon Mumbai Connected
                    </p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                    <button style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem'
                    }}>
                        <Settings size={18} />
                        Settings
                    </button>

                    <button 
                        onClick={() => {
                            logout();
                            setActiveTab('landing');
                        }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: '#ef4444',
                            fontSize: '0.9rem'
                        }}>
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
