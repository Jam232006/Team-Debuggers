import { useState } from 'react'
import Landing from './pages/Landing'
import FarmerDashboard from './pages/FarmerDashboard'
import BuyerDashboard from './pages/BuyerDashboard'
import MissionControl from './pages/MissionControl'
import Sidebar from './components/layout/Sidebar'
import Auth from './pages/Auth'
import Wallet from './pages/Wallet'
import Notifications from './components/common/Notifications'
import { useAuth } from './context/AuthContext'

function App() {
  const [activeTab, setActiveTab] = useState('landing')
  const { isAuthenticated, user } = useAuth()

  const handleLaunch = (roleOverride?: string) => {
    const targetRole = roleOverride || user?.role;
    if (isAuthenticated || roleOverride) {
      if (targetRole === 'admin') setActiveTab('mission');
      else if (targetRole === 'buyer') setActiveTab('buyer');
      else setActiveTab('farmer');
    } else {
      setActiveTab('auth');
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'landing': return <Landing onLaunch={() => handleLaunch()} />
      case 'auth': return <Auth onSuccess={() => handleLaunch(user?.role)} />
      case 'farmer': return isAuthenticated ? <FarmerDashboard /> : <Auth onSuccess={() => setActiveTab('farmer')} />
      case 'buyer': return isAuthenticated ? <BuyerDashboard /> : <Auth onSuccess={() => setActiveTab('buyer')} />
      case 'mission': return isAuthenticated ? <MissionControl /> : <Auth onSuccess={() => setActiveTab('mission')} />
      case 'wallet': return isAuthenticated ? <Wallet /> : <Auth onSuccess={() => setActiveTab('wallet')} />
      default: return <Landing onLaunch={() => handleLaunch()} />
    }
  }

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
      <Notifications />
      {(activeTab !== 'landing' && activeTab !== 'auth') && (
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
      <main style={{ 
        flex: 1, 
        marginLeft: (activeTab === 'landing' || activeTab === 'auth') ? 0 : 'var(--sidebar-width)',
        transition: 'margin 0.3s ease'
      }}>
        {renderContent()}
      </main>
    </div>
  )
}

export default App
