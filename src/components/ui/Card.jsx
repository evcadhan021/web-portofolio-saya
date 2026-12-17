export function Card({ children, className = '', hoverable = true }) {
  return (
    <div
      className={`bg-white border border-[#E2E8F0] rounded-2xl p-6 transition-all duration-300 dark:bg-[#1E293B] dark:border-[#334155] ${
        hoverable
          ? 'hover:-translate-y-1 hover:shadow-xl hover:border-[#2563EB] dark:hover:border-[#38BDF8]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card