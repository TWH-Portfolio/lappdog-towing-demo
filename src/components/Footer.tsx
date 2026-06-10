import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock } from 'lucide-react'

const serviceLinks = [
  { label: 'Flatbed Towing', hash: '#flatbed-towing' },
  { label: 'Roadside Assistance', hash: '#roadside-assistance' },
  { label: 'Heavy-Duty Towing', hash: '#heavy-duty-towing' },
  { label: 'Accident Recovery', hash: '#accident-recovery' },
  { label: 'Long-Distance Towing', hash: '#long-distance-towing' },
  { label: 'Lockout Service', hash: '#lockout-service' },
]

const pageLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

const legalLinks = [
  { label: 'Privacy & Terms', path: '/legal' },
]

export default function Footer() {
  return (
    <footer className="bg-steel-deep border-t border-steel-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-brass flex items-center justify-center">
                <span className="font-display font-bold text-steel-deep text-base leading-none">L</span>
              </div>
              <span className="font-display text-bone text-sm font-semibold uppercase tracking-wider">
                Lappdog
              </span>
            </div>
            <p className="font-body text-sm text-concrete leading-relaxed">
              Huntsville's trusted towing and recovery service since 2008.
              Flatbed-equipped fleet, GPS-dispatched, owner-answered calls.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="iron-label mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.hash}>
                  <Link
                    to={`/services${link.hash}`}
                    className="font-body text-sm text-concrete hover:text-brass transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="iron-label mb-4">Pages</h3>
            <ul className="space-y-2">
              {pageLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-concrete hover:text-brass transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-concrete hover:text-brass transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="iron-label mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+12565390017" className="flex items-center gap-2 text-sm text-concrete hover:text-brass transition-colors">
                  <Phone size={14} className="text-brass flex-shrink-0" />
                  (256) 539-0017
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-concrete">
                <MapPin size={14} className="text-brass flex-shrink-0 mt-0.5" />
                <span>1224 Putman Dr NW<br />Huntsville, AL 35816</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-concrete">
                <Clock size={14} className="text-brass flex-shrink-0" />
                24/7 Emergency Towing
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-steel-light flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-concrete/60">
            &copy; {new Date().getFullYear()} Lappdog Towing & Recovery. All rights reserved.
          </p>
          <p className="font-sans text-xs text-concrete/40">
            Huntsville, AL
          </p>
        </div>
      </div>
    </footer>
  )
}
