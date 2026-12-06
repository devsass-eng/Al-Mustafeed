import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail } from 'lucide-react'

const quickLinks = [
  { to: '/',             label: 'Home' },
  { to: '/about',        label: 'About AL-MUSTAFEED' },
  { to: '/programmes',   label: 'Programmes' },
  { to: '/gallery',      label: 'Gallery' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/admissions',   label: 'Admissions' },
  { to: '/contact',      label: 'Contact Us' },
]

const programmes = [
  'Qur\'an Reading',
  'Qur\'an Memorization',
  'Tajweed & Proper Recitation',
  'Islamic Studies',
]

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Top section */}
      <div className="container-custom py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo.jpg"
                alt="AL-MUSTAFEED Logo"
                className="h-14 w-14 rounded-full object-cover border-2 border-gold"
              />
              <div>
                <span className="block font-heading font-bold text-lg">AL-MUSTAFEED</span>
                <span className="block text-xs text-green-200">Qur'an Learning Institution</span>
              </div>
            </Link>
            <p className="text-green-100 text-sm leading-relaxed">
              Building knowledge through the light of the Qur'an. Nurturing Qur'anic knowledge, proper recitation, memorization and Islamic values since 2021.
            </p>
            <p className="mt-3 text-gold text-sm font-arabic italic">"Motto: The Beneficiaries"</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-gold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-green-100 hover:text-gold transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="text-gold">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="font-heading font-bold text-gold text-lg mb-5">Our Programmes</h3>
            <ul className="space-y-2">
              {programmes.map((p) => (
                <li key={p}>
                  <Link
                    to="/programmes"
                    className="text-green-100 hover:text-gold transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="text-gold">›</span> {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-gold text-lg mb-5">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0548863530"
                  className="flex items-start gap-3 text-green-100 hover:text-gold transition-colors text-sm"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>0548863530 (Primary)</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:0206094019"
                  className="flex items-start gap-3 text-green-100 hover:text-gold transition-colors text-sm"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>0206094019 (Alternative)</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-green-100 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>Tamale, Sagnarigu, Behind Batco Wall, Ghana.</span>
              </li>
              <li className="flex items-start gap-3 text-green-100 text-sm">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold" />
                <span className="italic text-green-300">Email coming soon</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-green-800">
        <div className="container-custom pt-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs sm:text-sm text-green-200 text-center sm:text-left">
          <p>© 2026 AL-MUSTAFEED. All Rights Reserved.</p>
          <p className="text-center">
            Established 2021 · Founder: Sulemana Fahad · Tamale, Ghana
          </p>
        </div>
      </div>
    </footer>
  )
}

