import { Shield, Database, Cpu, BriefcaseBusiness } from 'lucide-react'

const pillars = [
  {
    title: 'Full-stack delivery',
    description: 'I work across Angular, ASP.NET Web API, C#, and SQL Server to deliver features through existing application layers.',
    icon: Cpu,
  },
  {
    title: 'Debugging',
    description: 'I trace issues from browser requests and payloads through APIs and database queries to find where values go wrong.',
    icon: Shield,
  },
  {
    title: 'Reporting',
    description: 'I improve SQL-backed business reports and Excel exports, with attention to how users read and reconcile results.',
    icon: Database,
  },
  {
    title: 'Practical engineering',
    description: 'I keep changes focused, reuse established application layers, and document what has and has not been verified.',
    icon: BriefcaseBusiness,
  },
]

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
          <span className="inline-block h-px w-10 bg-slate-500" />
          01 — Introduction
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/3 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:p-8">
            <p className="text-lg leading-8 text-slate-200">
              I’m a software engineer working on retail POS and omnichannel applications. My day-to-day work spans Angular interfaces, C# and .NET APIs, and SQL Server. I enjoy following a feature or defect through the whole request path and making the smallest useful change within the existing architecture.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-[1.6rem] border border-white/10 bg-white/3 p-5 backdrop-blur-xl transition hover:border-white/15 hover:bg-white/5">
                <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/5 p-2.5">
                  <Icon className="h-5 w-5 text-emerald-200" />
                </div>
                <h3 className="mb-2 text-xl font-medium text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
