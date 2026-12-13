import { company } from '../../data/company'

/** Minimal footer: copyright + motto. */
export default function Footer() {
  const year = 2026
  return (
    <footer className="dark-surface bg-navy-950 text-sm text-slate-500">
      <div className="container-x flex flex-col items-center gap-2 pt-6 pb-20 text-center sm:flex-row sm:pb-6 sm:justify-between sm:text-left">
        <p>© {year} Wandie Global Inc. All Rights Reserved.</p>
        <p className="font-display font-semibold tracking-wide text-slate-300">
          {company.tagline}. <span className="text-gradient">Keep showing up.</span>
        </p>
      </div>
    </footer>
  )
}
