import { featuredProjects } from '../data/projects'
import SectionTitle from '../components/ui/SectionTitle'

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <SectionTitle
          title="Featured Projects"
          description="Some of my recent work"
          icon={null}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => {
            const linkClassName =
              'text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC] flex items-center gap-1'
            const linkContent = (
              <>
                View Project
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )

            return (
              <div
                key={project.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#2563EB] dark:bg-[#1E293B] dark:border-[#334155] dark:hover:border-[#38BDF8] rounded-xl overflow-hidden group transition-colors"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#FFFFFF]/90 text-[#0F172A] border border-[#E2E8F0] dark:bg-[#0F172A]/90 dark:text-[#F1F5F9] dark:border-[#334155] backdrop-blur px-2 py-1 rounded text-xs font-medium">
                    {project.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] dark:text-[#F1F5F9] dark:group-hover:text-[#38BDF8] mb-2 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#64748B] dark:text-[#94A3B8] text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B] dark:bg-[#0F172A] dark:border-[#334155] dark:text-[#94A3B8] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClassName}
                    >
                      {linkContent}
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className={`${linkClassName} cursor-not-allowed opacity-50`}
                    >
                      {linkContent}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects