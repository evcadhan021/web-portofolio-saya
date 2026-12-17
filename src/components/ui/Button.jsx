import { ArrowRight, Mail, Phone, X, Link } from 'lucide-react'

const ICONS = {
  Mail,
  Phone,
  X,
  Link,
  ArrowRight,
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  icon,
  iconRight,
  className = '',
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-[#2563EB] text-white hover:bg-[#1D4ED8] hover:translate-y-[-1px] shadow-md shadow-blue-600/20 dark:bg-[#38BDF8] dark:text-[#0F172A] dark:hover:bg-[#7DD3FC] dark:hover:translate-y-[-1px] dark:shadow-sky-400/30',
    outline:
      'border border-[#E2E8F0] text-[#0F172A] bg-white hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#F8FAFC] dark:border-[#334155] dark:text-[#F1F5F9] dark:bg-[#1E293B] dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8] dark:hover:bg-[#1E293B]',
    ghost:
      'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] dark:hover:bg-[#1E293B]',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  }

  const Comp = href ? 'a' : 'button'
  const TheIcon = ({ component: Component, ...props }) => <Component {...props} />

  return (
    <Comp
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon && ICONS[icon] && (
        <TheIcon component={ICONS[icon]} className="w-4 h-4" />
      )}
      {children}
      {iconRight && ICONS[iconRight] && (
        <TheIcon component={ICONS[iconRight]} className="w-4 h-4" />
      )}
    </Comp>
  )
}

export default Button