import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Iphone } from './pages/Iphone'
import { Mac } from './pages/Mac'
import { Ipad } from './pages/Ipad'
import { Watch } from './pages/Watch'
import { AirPods } from './pages/AirPods'
import { Store } from './pages/Store'
import { AnimatePresence } from 'framer-motion'

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Store />} />
        <Route path="/iphone" element={<Iphone />} />
        <Route path="/mac" element={<Mac />} />
        <Route path="/ipad" element={<Ipad />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/airpods" element={<AirPods />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div style={{ background: '#000', minHeight: '100vh' }}>
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  )
}

export default App
