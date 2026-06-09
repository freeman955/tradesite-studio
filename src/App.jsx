import { useState } from 'react'
import { useScrolled } from './hooks/useScrolled'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WeChatFloat from './components/layout/WeChatFloat'
import StickyCTA from './components/layout/StickyCTA'
import Disclaimer from './components/layout/Disclaimer'
import HomePage from './pages/HomePage'
import Pricing from './components/Pricing'
import Portfolio from './components/Portfolio'
import About from './components/About'
import Contact from './components/Contact'

const PAGES = {
  Home: HomePage,
  Pricing,
  Portfolio,
  About,
  Contact,
}

export default function App() {
  const [page, setPage] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled()

  function goTo(p) {
    setPage(p)
    setMenuOpen(false)
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 10)
  }

  const Page = PAGES[page]

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        background: '#FAFBFF',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      <Navbar
        page={page}
        menuOpen={menuOpen}
        scrolled={scrolled}
        onNavigate={goTo}
        onToggleMenu={() => setMenuOpen((o) => !o)}
      />

      <main>
        <Page goTo={goTo} />
      </main>

      <Footer onNavigate={goTo} />

      <WeChatFloat onContact={() => goTo('Contact')} />
      <StickyCTA onContact={() => goTo('Contact')} />
      <Disclaimer />
    </div>
  )
}
