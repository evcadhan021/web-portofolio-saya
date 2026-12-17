import { SectionTitle } from '../components/ui/SectionTitle'
import claudeAiIcon from '../assets/images/ClaudeAi.png'
import clineAiIcon from '../assets/images/ClineAi.png'
import geminiAiIcon from '../assets/images/GeminiAi.png'
import groqAiIcon from '../assets/images/GroqAi.png'
import antiGravityIcon from '../assets/images/AntiGravity.png'

const aiTools = [
  { name: 'Claude AI', icon: claudeAiIcon, description: 'Advanced LLM for code generation and debugging' },
  { name: 'Cline AI', icon: clineAiIcon, description: 'AI assistant focused on development workflow optimization' },
  { name: 'Gemini AI', icon: geminiAiIcon, description: 'Google\'s multimodal AI for research and coding support' },
  { name: 'Groq AI', icon: groqAiIcon, description: 'High-speed inference for real-time AI assistance' },
  { name: 'AntiGravity', icon: antiGravityIcon, description: 'Creative AI tool for unique visual generation' },
]

export function AiSection() {
  return (
    <section id="ai" className="section py-24 md:py-32 relative overflow-hidden">
      <div className="container max-w-[1200px] px-4 mx-auto z-10">
        <SectionTitle
          title="AI Tools I Use"
          description="Tools that boost my productivity and help me build better projects faster"
          icon={null}
        />

        <div className="grid md:grid-cols-2 gap-6 pt-8">
          {aiTools.map((tool) => (
            <div
              key={tool.name}
              className="bg-[#FFFFFF] dark:bg-[#1E293B] border border-[#334155] rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center gap-4"
            >
              <img
                src={tool.icon}
                alt={tool.name}
                className="w-16 h-16 object-contain rounded-md"
              />
              <h3 className="text-lg font-semibold text-[#0F172A] dark:text-[#F1F5F9] text-center">{tool.name}</h3>
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8] text-center line-clamp-2">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AiSection