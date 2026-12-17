import { useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useDarkMode } from '../../hooks/useDarkMode'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
  { name: 'AI Tools', href: '#ai' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { darkMode, toggle } = useDarkMode()

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#334155] transition-colors duration-300"
      aria-label="Main navigation"
    >
      <div className="container max-w-[1200px] px-4 mx-auto">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setIsOpen(false)}
          >
            <span className="w-6 h-6 rounded-xl bg-[#2563EB] dark:bg-[#38BDF8] flex items-center justify-center text-white dark:text-[#0F172A] group-hover:rotate-12 transition-transform">
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </>
            </span>
            <span className="font-heading font-bold text-xl text-[#0F172A] dark:text-[#F1F5F9] tracking-tight">
              DevPorto
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            {/* Dark Mode Toggle */}
            <button
              onClick={toggle}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] cursor-pointer"
            >
              {!darkMode ? (
                <>
                  <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                    Day Mode
                  </span>
                  <div className="w-5 h-5 rounded-full bg-[#FFFFFF] border border-[#E2E8F0] shadow-sm flex items-center justify-center">
                    <Sun className="w-3 h-3 text-[#2563EB]" />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-5 h-5 rounded-full bg-[#38BDF8] shadow-sm flex items-center justify-center">
                    <Moon className="w-3 h-3 text-[#0F172A]" />
                  </div>
                  <span className="text-xs font-bold text-[#F1F5F9] uppercase tracking-wider">
                    Night Mode
                  </span>
                </>
              )}
            </button>
          </div>

          <button
            className="md:hidden p-2 text-[#64748B] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden bg-[#FFFFFF] border-b border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155]"
          onClick={() => setIsOpen(false)}
        >
          <div className="container px-4 py-6 space-y-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-lg font-medium text-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#2563EB] dark:text-[#F1F5F9] dark:hover:bg-[#0F172A] dark:hover:text-[#38BDF8] rounded-xl transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                className="block w-full py-2.5 bg-[#2563EB] text-white text-center rounded-xl font-medium hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#7DD3FC] transition-colors"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
