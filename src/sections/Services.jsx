import SectionTitle from '../components/ui/SectionTitle'

const services = [
  {
    title: 'Landing Page Development',
    description:
      'Landing page yang responsif dan dirancang untuk meningkatkan konversi sesuai kebutuhan bisnis Anda.',
    icon: '📄',
  },
  {
    title: 'Company Profile Website',
    description:
      'Website company profile modern dan profesional yang mencerminkan identitas brand Anda.',
    icon: '🏢',
  },
  {
    title: 'Business Website',
    description:
      'Website bisnis lengkap dengan fitur-fitur yang dibutuhkan untuk mendukung pertumbuhan usaha.',
    icon: '💼',
  },
  {
    title: 'Website Maintenance',
    description:
      'Layanan pemeliharaan website meliputi pembaruan, keamanan, dan optimalisasi performa.',
    icon: '🔧',
  },
  {
    title: 'Responsive Application Development',
    description:
      'Pengembangan aplikasi responsif yang bekerja dengan lancar di berbagai perangkat, desktop maupun mobile.',
    icon: '📱',
  },
  {
    title: 'Application Maintenance',
    description:
      'Pemeliharaan aplikasi meliputi perbaikan bug, pembaruan fitur, dan dukungan teknis.',
    icon: '🛠️',
  },
  {
    title: 'Website and Application Development',
    description:
      'Menerima jasa pembuatan website dan aplikasi yang dirancang sesuai kebutuhan, tujuan, dan karakteristik bisnis Anda.',
    icon: '💻',
  },
  {
    title: 'Application Publication & Website Deployment',
    description:
      'Membantu memublikasikan aplikasi Android ke Google Play Store atau melakukan deployment website agar dapat diakses secara online.',
    icon: '🚀',
  },
]

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <SectionTitle
          title="Services"
          description="Web and application development services I offer."
          icon={null}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB] dark:bg-[#1E293B] dark:border-[#334155] dark:hover:border-[#38BDF8] rounded-xl p-6 text-center transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/10 dark:bg-[#38BDF8]/15 flex items-center justify-center mx-auto mb-4 text-2xl">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F1F5F9] mb-2">
                {service.title}
              </h3>
              <p className="text-[#64748B] dark:text-[#94A3B8] text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services