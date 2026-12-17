import SectionTitle from '../components/ui/SectionTitle'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CTO, TechStartup',
    content:
      '"Alex is an exceptional developer who delivers high-quality work on time. His attention to detail and problem-solving skills are outstanding."',
    image: null,
  },
]

export function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section id="testimonials" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <SectionTitle
          title="Testimonials"
          description="What clients say about working with me."
          icon={null}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-xl p-6 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                {t.image ? (
                  <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#2563EB] dark:bg-[#38BDF8] flex items-center justify-center text-white dark:text-[#0F172A] font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]">{t.name}</p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{t.role}</p>
                </div>
              </div>
              <p className="text-[#64748B] dark:text-[#94A3B8] text-sm leading-relaxed italic">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials