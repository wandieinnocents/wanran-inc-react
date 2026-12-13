import Reveal from './Reveal'

/** Consistent eyebrow + heading + intro block for sections. */
export default function SectionHeading({ eyebrow, title, intro, align = 'center', dark = false, as: Tag = 'h2', className = '' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${dark ? 'eyebrow-dark' : ''} ${centered ? 'justify-center' : ''}`}>
          <span className={`h-px w-6 ${dark ? 'bg-accent-400' : 'bg-brand-500'}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={`mt-4 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </Tag>
      {intro && (
        <p className={`mt-3 text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-muted'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
