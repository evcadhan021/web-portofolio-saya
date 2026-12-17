import SectionTitle from '../components/ui/SectionTitle'

const experiences = [
  {
    title: 'Mahasiswa Informatika',
    institution: 'Universitas Bina Sarana Informatika (UBSI)',
    period: '2025 – Sekarang',
    type: 'Pendidikan',
    description:
      'Belajar dasar-dasar ilmu komputer, pemrograman, dan pengembangan perangkat lunak dengan fokus pada pengembangan aplikasi mobile dan web.',
  },
  {
    title: 'Frontend Developer',
    institution: 'Independent',
    period: '2024 – Sekarang',
    type: 'Freelance',
    description:
      'Membangun berbagai jenis website seperti landing page, profil perusahaan, hingga aplikasi web dengan desain yang rapi dan optimal di berbagai perangkat.',
  },
  {
    title: 'Pengembang Flutter',
    institution: 'Independent',
    period: '2023 – Sekarang',
    type: 'Freelance',
    description:
      'Mengembangkan aplikasi mobile Android dan iOS menggunakan Flutter dan Dart, mencakup integrasi API, manajemen state, dan penyimpanan data.',
  },
  {
    title: 'Dasar Pemrograman Web',
    institution: 'Online Learning',
    period: '2023',
    type: 'Sertifikasi',
    description:
      'Menyelesaikan program sertifikasi HTML, CSS, dan JavaScript modern dari platform pembelajaran online.',
  },
]

export function Experiences() {
  return (
    <section id="experience" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <SectionTitle
          title="Experience & Journey"
          description="Education, projects, and achievements in my journey as a developer."
          icon={null}
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute inset-y-0 left-1.5 w-0.5 bg-[#E2E8F0] dark:bg-[#334155]" />
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative mb-12 pl-10">
              <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-[#2563EB] border-2 border-[#F8FAFC] dark:bg-[#38BDF8] dark:border-[#0F172A]" />
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-xl p-6 transition-colors">
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] uppercase tracking-wider">
                    {exp.type}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">{exp.period}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-[#F1F5F9] mb-1">{exp.title}</h3>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8] mb-2">{exp.institution}</p>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experiences