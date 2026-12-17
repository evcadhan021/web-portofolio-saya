import { Layout } from 'lucide-react'

export function SectionTitle({ title, description, icon: Icon = Layout }) {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center justify-center gap-2 mb-4">
        {Icon && <Icon className="w-6 h-6 text-[#2563EB] dark:text-[#38BDF8]" />}
        <h2 className="text-3xl font-bold text-[#0F172A] dark:text-[#F1F5F9] tracking-tight">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-[#64748B] dark:text-[#94A3B8] text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionTitle