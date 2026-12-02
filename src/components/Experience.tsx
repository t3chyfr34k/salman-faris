export function Experience() {
  const roles = [
    { when: 'Oct 2025 — Present', title: 'Trainee Engineer · Asten Labs', detail: 'Develop REST APIs using C#/.NET, work with SQL Server, troubleshoot backend issues, and deliver Angular, API, and database changes for retail POS and omnichannel applications.' },
    { when: 'Jan 2024 — Feb 2024', title: 'Data Analysis Intern · Cognifyz Technologies (Remote)', detail: 'Created reports and visualisations from restaurant datasets, cleaned and transformed data, and used analysis to support data-informed decisions.' },
  ]
  return <section id="experience" className="relative px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl">
    <div className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400"><span className="inline-block h-px w-10 bg-slate-500" />08 — Experience</div>
    <div className="rounded-[1.8rem] border border-white/10 bg-white/3 p-6 backdrop-blur-xl sm:p-8"><div className="space-y-8">{roles.map((role) => <article key={role.title} className="border-l border-white/15 pl-5 sm:pl-7"><p className="text-[10px] uppercase tracking-[0.25em] text-slate-400">{role.when}</p><h3 className="mt-3 text-xl font-medium text-white">{role.title}</h3><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">{role.detail}</p></article>)}</div></div>
  </div></section>
}
