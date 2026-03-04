import { useState } from 'react'
import Landing from './pages/Landing'
import FarmerDashboard from './pages/FarmerDashboard'
import BuyerDashboard from './pages/BuyerDashboard'
import MissionControl from './pages/MissionControl'
import Sidebar from './components/layout/Sidebar'

function App() {
  const [activeTab, setActiveTab] = useState('landing')

  const renderContent = () => {
    switch (activeTab) {
      case 'landing': return <Landing onLaunch={() => setActiveTab('farmer')} />
      case 'farmer': return <FarmerDashboard />
      case 'buyer': return <BuyerDashboard />
      case 'mission': return <MissionControl />
      default: return <Landing onLaunch={() => setActiveTab('farmer')} />
    }
  }

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
      {activeTab !== 'landing' && (
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
      <main style={{ 
        flex: 1, 
        marginLeft: activeTab === 'landing' ? 0 : 'var(--sidebar-width)',
        transition: 'margin 0.3s ease'
      }}>
        {renderContent()}
      </main>
    </div>
  )
}

export default App
