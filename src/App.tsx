import { Routes, Route } from 'react-router-dom'
import { Hub } from './pages/Hub'
import { Header } from './components/Header'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Hub />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
