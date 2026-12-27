import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-brand-500 text-white shadow-[0_10px_30px_-12px_rgb(37_99_235/0.7)] hover:bg-brand-600 hover:shadow-[0_14px_34px_-12px_rgb(37_99_235/0.8)]',
  secondary: 'bg-white text-ink ring-1 ring-line hover:ring-slate-300 hover:bg-surface',
  dark: 'bg-navy-900 text-white hover:bg-navy-800',
  ghostLight: 'bg-white/5 text-white ring-1 ring-white/20 hover:bg-white/10 hover:ring-white/35 backdrop-blur',
  white: 'bg-white text-ink hover:bg-brand-50',
  whatsapp: 'bg-[#1FA855] text-white hover:bg-[#178a45] shadow-[0_10px_30px_-14px_rgb(31_168_85/0.8)]',
}

const sizes = {
  sm: 'h-10 px-4 text-sm gap-2',
  md: 'h-12 px-6 text-[0.9375rem] gap-2.5',
  lg: 'h-14 px-7 text-base gap-3 md:max-lg:h-12 md:max-lg:px-4 md:max-lg:text-sm md:max-lg:gap-2',
}

/**
 * Renders a router Link (`to`), an anchor (`href`) or a button.
 * External links open in a new tab with safe rel attributes.
 */
export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, external, ...props }) {
  const cls = `group inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    const ext = external ?? /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  )
}
