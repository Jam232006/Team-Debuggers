import { useState } from 'react';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, History, ShieldCheck, Activity } from 'lucide-react';

const Wallet = () => {
    const [balance, setBalance] = useState('0.0000');
    const [isConnected, setIsConnected] = useState(false);
    const [walletAddress, setWalletAddress] = useState('');
    const [transactions, setTransactions] = useState<{ id: string, type: 'Send' | 'Receive', amount: string, date: string, status: string }[]>([]);

    const connectWallet = async () => {
        // Mock connection
        setIsConnected(true);
        setWalletAddress('0x4F9...A32B');
        setBalance('12.4500');
        setTransactions([
            { id: '1', type: 'Receive', amount: '2.5', date: '2026-03-14 10:00', status: 'Completed' },
            { id: '2', type: 'Send', amount: '0.8', date: '2026-03-13 14:30', status: 'Completed' },
        ]);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Escrow & Wallet</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your blockchain assets and trust scores</p>
                </div>

                {!isConnected ? (
                    <button 
                        onClick={connectWallet}
                        className="glass-hover"
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.75rem',
                            padding: '0.75rem 1.5rem',
                            background: 'var(--accent-orange)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            fontWeight: 600,
                            boxShadow: '0 0 20px var(--accent-orange-glow)'
                        }}>
                        <WalletIcon size={18} />
                        Connect MetaMask
                    </button>
                ) : (
                    <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 1rem', borderRadius: '12px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }}></div>
                        <span style={{ fontFamily: 'monospace', color: 'var(--accent-orange)' }}>{walletAddress}</span>
                    </div>
                )}
            </div>

            <div className="dashboard-grid">
                {/* Balance Card */}
                <div className="glass" style={{ gridColumn: 'span 4', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                        <WalletIcon size={20} />
                        <span>Total Balance</span>
                    </div>
                    <div>
                        <h2 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>
                            {balance} <span style={{ fontSize: '1.5rem', color: 'var(--accent-orange)', fontWeight: 600 }}>POL</span>
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>≈ ${(parseFloat(balance) * 0.85).toFixed(2)} USD</p>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                        <button style={{
                            flex: 1, padding: '0.75rem',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                        }}>
                            <ArrowUpRight size={16} /> Send
                        </button>
                        <button style={{
                            flex: 1, padding: '0.75rem',
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                        }}>
                            <ArrowDownLeft size={16} /> Receive
                        </button>
                    </div>
                </div>

                {/* Trust Score Card */}
                <div className="glass" style={{ gridColumn: 'span 4', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        <ShieldCheck size={20} color="#10b981" />
                        <span>System Trust Score</span>
                    </div>

                    <div style={{ 
                        width: '150px', height: '150px', 
                        borderRadius: '50%', 
                        border: '8px solid rgba(16, 185, 129, 0.2)',
                        borderTopColor: '#10b981',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto',
                        boxShadow: '0 0 30px rgba(16, 185, 129, 0.1)',
                        position: 'relative'
                    }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 700, color: '#10b981' }}>98</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>/ 100</span>
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.9rem', color: 'white' }}>Excellent Reputation</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>15 successful transactions</p>
                    </div>
                </div>

                {/* Network Status Card */}
                 <div className="glass" style={{ gridColumn: 'span 4', padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        <Activity size={20} color="var(--accent-orange)" />
                        <span>Blockchain Status</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Network</span>
                            <span style={{ fontWeight: 600 }}>Polygon Amoy Testnet</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Gas Price</span>
                            <span style={{ fontWeight: 600 }}>~35 Gwei</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Escrow Contract</span>
                            <span style={{ fontWeight: 600, color: 'var(--accent-orange)', fontFamily: 'monospace' }}>0x8E1...C3A</span>
                        </div>
                    </div>
                </div>

                {/* History Card */}
                <div className="glass" style={{ gridColumn: 'span 12', padding: '2rem', marginTop: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        <History size={20} />
                        <span>Transaction History</span>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <th style={{ paddingBottom: '1rem' }}>Type</th>
                                <th style={{ paddingBottom: '1rem' }}>Amount</th>
                                <th style={{ paddingBottom: '1rem' }}>Date</th>
                                <th style={{ paddingBottom: '1rem' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.length > 0 ? transactions.map((tx) => (
                                <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                                    <td style={{ padding: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {tx.type === 'Receive' ? <ArrowDownLeft size={16} color="#10b981" /> : <ArrowUpRight size={16} color="#ef4444" />}
                                        {tx.type}
                                    </td>
                                    <td style={{ padding: '1rem 0', fontWeight: 600 }}>
                                        {tx.amount} POL
                                    </td>
                                    <td style={{ padding: '1rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tx.date}</td>
                                    <td style={{ padding: '1rem 0' }}>
                                        <span style={{ 
                                            padding: '0.25rem 0.75rem', 
                                            background: tx.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 107, 0, 0.1)',
                                            color: tx.status === 'Completed' ? '#10b981' : 'var(--accent-orange)',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem'
                                        }}>
                                            {tx.status}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={4} style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                        No transactions found. Connect wallet to view history.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default Wallet;
