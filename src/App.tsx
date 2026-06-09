import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Hub } from './pages/Hub'
import { Header } from './components/Header'
import { questfulApi } from './services/questfulApi'

function App() {
  const [headerStats, setHeaderStats] = useState({ level: 1, xp: 0 })

  useEffect(() => {
    const fetchStats = async () => {
      const stats = await questfulApi.getStats()
      if (stats) {
        setHeaderStats({ level: stats.level, xp: stats.total_xp })
      }
    }
    fetchStats()
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header level={headerStats.level} xp={headerStats.xp} />
      <main>
        <Routes>
          <Route path="/" element={<Hub />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
