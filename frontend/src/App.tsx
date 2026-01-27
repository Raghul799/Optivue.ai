import { useState, useEffect } from 'react'
import Welcome from './pages/welcome'
import Story from './pages/story'

function App() {
  const [currentPage, setCurrentPage] = useState<'welcome' | 'story'>('welcome')

  useEffect(() => {
    // Simple routing based on URL hash
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) // Remove the '#'
      if (hash === 'story') {
        setCurrentPage('story')
      } else {
        setCurrentPage('welcome')
      }
    }

    handleHashChange() // Check initial hash
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return currentPage === 'welcome' ? <Welcome /> : <Story />
}

export default App

