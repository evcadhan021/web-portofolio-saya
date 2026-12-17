import { Code2, Flame, Layers3, MousePointer2, Zap } from 'lucide-react'
import { skills } from '../data/skills'
import SectionTitle from '../components/ui/SectionTitle'
import htmlIcon from '../assets/images/HTML.png'
import cssIcon from '../assets/images/CSS.png'
import javascriptIcon from '../assets/images/JavaScript.jpg'
import reactIcon from '../assets/images/React.png'
import typescriptIcon from '../assets/images/TypeScript.jpg'
import tailwindIcon from '../assets/images/TailwindCSS.png'
import flutterIcon from '../assets/images/Flutter.png'
import dartIcon from '../assets/images/Dart.png'
import githubIcon from '../assets/images/Github.png'
import figmaIcon from '../assets/images/Figma.png'
import visualStudioCodeIcon from '../assets/images/VisualStudioCode.png'

const skillImageIcons = {
  HTML5: htmlIcon,
  CSS3: cssIcon,
  'JavaScript (ES6+)': javascriptIcon,
  React: reactIcon,
  TypeScript: typescriptIcon,
  'Tailwind CSS': tailwindIcon,
  'React Native': reactIcon,
  Flutter: flutterIcon,
  Dart: dartIcon,
  'Git & GitHub': githubIcon,
  Figma: figmaIcon,
  'VS Code': visualStudioCodeIcon,
}

const fallbackSkillIcons = {
  'Next.js': Code2,
  Vite: Zap,
  Firebase: Flame,
  Prototyping: MousePointer2,
  'Design Systems': Layers3,
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container max-w-[1200px] px-4 mx-auto">
        <SectionTitle
          title="Technologies I Master"
          description="Technologies and tools I work with"
          icon={null}
        />

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((category) => (
            <div key={category.category} className="bg-[#FFFFFF] border border-[#E2E8F0] dark:bg-[#1E293B] dark:border-[#334155] rounded-xl p-6 transition-colors">
              <h3 className="text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9] mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]" />
                {category.category}
              </h3>
              <ul className="space-y-4">
                {category.items.map((skill) => {
                  const imageIcons = skillImageIcons[skill.name]
                  const FallbackIcon = fallbackSkillIcons[skill.name] ?? Code2

                  return (
                    <li key={skill.name} className="group">
                      <div className="flex justify-between mb-1">
                        <span className="flex items-center gap-2 text-sm text-[#64748B] group-hover:text-[#0F172A] dark:text-[#94A3B8] dark:group-hover:text-[#F1F5F9] transition-colors">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                            {imageIcons ? (
                              <img
                                src={imageIcons}
                                alt=""
                                aria-hidden="true"
                                className="h-5 w-5 object-contain"
                              />
                            ) : (
                              <FallbackIcon
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            )}
                          </span>
                          {skill.name}
                        </span>
                        <span className="text-xs font-medium text-[#2563EB] dark:text-[#38BDF8]">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-[#E2E8F0] dark:bg-[#334155] rounded-full h-1.5">
                        <div
                          className="bg-[#2563EB] dark:bg-[#38BDF8] h-1.5 rounded-full transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills