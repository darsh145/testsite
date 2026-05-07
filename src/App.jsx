import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Portfolio from './pages/Portfolio'
import Concepts from './pages/Concepts'
import StoreLocator from './pages/StoreLocator'
import NewsEvents from './pages/NewsEvents'
import Careers from './pages/Careers'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/concepts" element={<Concepts />} />
        <Route path="/store-locator" element={<StoreLocator />} />
        <Route path="/news-events" element={<NewsEvents />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </BrowserRouter>
  )
}
