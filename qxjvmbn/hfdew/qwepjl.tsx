import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { portfolioProjects, type PortfolioProject } from '../xgewyguffwhc/qwepjl'

type ProjectDetailProps = { slug: string }

function Header({ project }: { project: PortfolioProject }) {
  return <div className="mb-10">
    <button type="button" onClick={() => { window.history.pushState({}, '', `${window.location.pathname}#projects`); window.dispatchEvent(new HashChangeEvent('hashchange')) }} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"><ArrowLeft className="h-4 w-4" />Back to projects</button>
    <div className="mt-6 text-xs uppercase tracking-[0.24em] text-slate-500">Portfolio / {project.category} / {project.title}</div>
    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-emerald-100"><ShieldCheck className="h-3.5 w-3.5" />Work experience</div>
    <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-[-0.05em] text-white sm:text-6xl">{project.title}</h1>
    <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">{project.description}</p>
  </div>
}

export function ProjectDetail({ slug }: ProjectDetailProps) {
  const project = portfolioProjects.find((item) => item.slug === slug) ?? portfolioProjects[0]
  return <main className="min-h-screen px-4 pb-24 pt-28 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><Header project={project} /><div className="grid gap-5 lg:grid-cols-2">
    <section className="rounded-[1.8rem] border border-white/10 bg-white/3 p-6 backdrop-blur-xl"><h2 className="text-lg font-medium text-white">Challenge</h2><p className="mt-3 text-sm leading-7 text-slate-300">{project.problem}</p></section>
    <section className="rounded-[1.8rem] border border-white/10 bg-white/3 p-6 backdrop-blur-xl"><h2 className="text-lg font-medium text-white">What I built</h2><p className="mt-3 text-sm leading-7 text-slate-300">{project.built}</p></section>
    <section className="rounded-[1.8rem] border border-white/10 bg-white/3 p-6 backdrop-blur-xl"><h2 className="text-lg font-medium text-white">Outcome &amp; scope</h2><p className="mt-3 text-sm leading-7 text-slate-300">{project.result}</p></section>
    <section className="rounded-[1.8rem] border border-white/10 bg-white/3 p-6 backdrop-blur-xl"><h2 className="text-lg font-medium text-white">Technologies</h2><div className="mt-4 flex flex-wrap gap-2">{project.tech.map((technology) => <span key={technology} className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-2 text-xs text-slate-200">{technology}</span>)}</div><p className="mt-6 text-xs uppercase tracking-[0.18em] text-slate-500">{project.status}</p></section>
  </div></div></main>
}
