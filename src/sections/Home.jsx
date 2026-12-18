import htmlIcon from '../assets/images/HTML.png'
import cssIcon from '../assets/images/CSS.png'
import javascriptIcon from '../assets/images/JavaScript.jpg'
import typescriptIcon from '../assets/images/TypeScript.jpg'
import reactIcon from '../assets/images/React.png'
import flutter from '../assets/images/Flutter.png'
import nodeIcon from '../assets/images/nodeJS.png'
import DartIcon from '../assets/images/Dart.png'
import profilePhoto from '../assets/images/PP.png'
import cv from '../assets/CVmuhamadramdhan.pdf'

export function Home() {
  const technologies = [
    { name: 'HTML', icon: htmlIcon },
    { name: 'CSS', icon: cssIcon },
    { name: 'JavaScript', icon: javascriptIcon },
    { name: 'TypeScript', icon: typescriptIcon },
    { name: 'React', icon: reactIcon },
    { name: 'Flutter', icon: flutter },
    { name: 'Dart', icon: DartIcon },
    { name: 'Node.js', icon: nodeIcon },
  ]

  return (
    <section id="home" className="relative pt-24 pb-32 overflow-hidden">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-up">
            <span className="inline-block px-3 py-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] text-xs font-semibold uppercase tracking-wider">
              I'm a Mobile & Web Developer
            </span>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-[#0F172A] dark:text-[#F1F5F9] leading-tight tracking-tight">
              Hi, I'm ndan
            </h1>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#2563EB] dark:text-[#38BDF8] mt-2">
              I build things for the web and apps.
            </h2>
            <p className="text-lg text-[#64748B] dark:text-[#94A3B8] leading-relaxed max-w-lg mt-4">
              I am a passionate app and web developer,
              specializing in creating amazing digital experiences with modern technology and artificial intelligence (AI)
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a
                href="#projects"
                className="px-6 py-3 bg-[#2563EB] text-white rounded-xl font-medium hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#7DD3FC] transition-all flex items-center gap-2 shadow-md shadow-[#2563EB]/20 dark:shadow-[#38BDF8]/20"
              >
                View My Work
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href={cv}
                download="CVmuhamadramdhan.pdf"
                className="px-6 py-3 border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] rounded-xl font-medium hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8] transition-all flex items-center gap-2"
              >
                Download CV
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech.name}
                  title={tech.name}
                  aria-label={tech.name}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-sm transition-transform hover:-translate-y-1 dark:border-[#334155] dark:bg-[#1E293B]"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="h-full w-full object-contain"
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div
              className="absolute inset-0 bg-[#2563EB]/15 dark:bg-[#38BDF8]/15 rounded-full blur-[100px] pointer-events-none"
            />
            <div className="relative z-10 max-w-md mx-auto rounded-[34px] border border-[#E2E8F0] bg-white p-2 shadow-2xl shadow-[0_0_25px_rgba(37,99,235,0.4)] dark:border-[#334155] dark:bg-[#1E293B]">
              <img
                src={profilePhoto}
                alt="Foto profil"
                className="w-full rounded-[26px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home