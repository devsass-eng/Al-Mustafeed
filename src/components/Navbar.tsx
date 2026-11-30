import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { to: '/',             label: 'Home' },
  { to: '/about',        label: 'About AL-MUSTAFEED' },
  { to: '/programmes',   label: 'Programmes' },
  { to: '/gallery',      label: 'Gallery' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/admissions',   label: 'Admissions' },
  { to: '/contact',      label: 'Contact Us' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const close = () => setIsOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0" onClick={close}>
            <img
              src="/images/logo.jpg"
              alt="AL-MUSTAFEED Logo"
              className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-primary"
            />
            <div className="leading-tight">
              <span className="block font-heading font-bold text-primary text-sm md:text-base">AL-MUSTAFEED</span>
              <span className="block text-xs text-gray-500 font-sans">Qur'an Learning Institution</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `nav-link px-3 py-2 rounded-md text-gray-700 ${isActive ? 'nav-link-active text-gold font-semibold' : 'hover:text-primary hover:bg-green-50'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-primary hover:bg-green-50 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-t border-gray-100 shadow-lg`}
      >
        <ul className="container-custom py-4 flex flex-col gap-1">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-gray-700 font-medium transition-colors ${
                    isActive ? 'bg-primary text-white' : 'hover:bg-green-50 hover:text-primary'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

