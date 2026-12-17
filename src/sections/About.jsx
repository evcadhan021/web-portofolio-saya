import { Sparkles } from 'lucide-react'
import SectionTitle from '../components/ui/SectionTitle'

const stats = [
  { label: 'Years Experience', value: '3+', icon: <Sparkles className="w-6 h-6 text-[#2563EB] dark:text-[#38BDF8]" /> },
  { label: 'Projects Completed', value: '8', icon: <span className="w-6 h-6 text-[#2563EB] dark:text-[#38BDF8]">💻</span> },
  { label: 'Happy Clients', value: '8', icon: <span className="w-6 h-6 text-emerald-500 dark:text-emerald-400">😊</span> },
  { label: 'Client Satisfaction', value: '100%', icon: <span className="w-6 h-6 text-amber-500 dark:text-amber-400">🏆</span> },
]

export function About() {
  return (
    <section id="about" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <SectionTitle
              title="About Me"
              description="I'm passionate about creating digital solutions"
              icon={Sparkles}
            />
            <p className="text-[#64748B] dark:text-[#94A3B8] leading-relaxed text-lg">
              With 3+ years of experience, I help
              businesses and individuals build clean, efficient, and
              user-friendly code through the entire development process.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] text-white rounded-xl font-medium hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#7DD3FC] transition-colors"
            >
              Learn More About Me
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-xl p-6 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  {stat.icon}
                  <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#0F172A] dark:text-[#F1F5F9]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About