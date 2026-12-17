import { Mail, Phone, X, Link } from 'lucide-react'
import { socials } from '../../data/socials'

const ICONS = { Mail, Phone, X, Link }

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E2E8F0] dark:bg-[#0F172A] dark:border-[#334155] pt-12 pb-8 transition-colors duration-300">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-xl bg-[#2563EB] dark:bg-[#38BDF8] flex items-center justify-center text-white dark:text-[#0F172A]">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </span>
              <span className="font-heading font-bold text-xl text-[#0F172A] dark:text-[#F1F5F9] tracking-tight">
                DevPorto
              </span>
            </div>
            <p className="text-[#64748B] dark:text-[#94A3B8] text-sm leading-relaxed max-w-xs">
              Building exceptional digital experiences with modern technologies.
            </p>
          </div>

          <div>
            <h3 className="text-[#0F172A] dark:text-[#F1F5F9] font-semibold mb-6">Kontak</h3>
            <ul className="space-y-3 text-sm">
              {socials.map((social) => {
                const Icon = ICONS[social.icon]
                return (
                  <li key={social.name} className="flex items-center gap-3">
                    {Icon && <Icon className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8]" />}
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-[#0F172A] dark:text-[#F1F5F9] font-semibold mb-6">Navigasi</h3>
            <ul className="space-y-3 text-sm">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Services'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[#0F172A] dark:text-[#F1F5F9] font-semibold mb-6">Ikuti Saya</h3>
            <div className="flex gap-4">
              {socials.map((social) => {
                const Icon = ICONS[social.icon]
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B] flex items-center justify-center hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] dark:bg-[#1E293B] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:bg-[#38BDF8] dark:hover:text-[#0F172A] dark:hover:border-[#38BDF8] transition-all"
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] dark:border-[#334155] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>
            &copy; {currentYear} DevPorto. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#64748B] hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#38BDF8] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
