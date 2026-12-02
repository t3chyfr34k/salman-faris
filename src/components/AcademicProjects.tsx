const labs = [
  { title: 'Eye Precaution with AI', description: 'An academic AI project exploring screen exposure, blink rate, and eye strain, with alerts and healthier screen-use recommendations.' },
  { title: 'Real-Time Communication Translator', description: 'A speech-to-text and translation project exploring multilingual speech recognition and contextual NLP.' },
  { title: 'Meditron — AI-Powered Medical Chatbot', description: 'An academic conversational prototype that uses symptoms to suggest possible conditions and general health information.' },
]

export function AcademicProjects() {
  return (
    <section id="labs" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
          <span className="inline-block h-px w-10 bg-slate-500" />
          Academic Projects
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {labs.map((lab) => (
            <article key={lab.title} className="rounded-[1.6rem] border border-white/10 bg-white/3 p-5 backdrop-blur-xl">
              <div className="mb-4 h-2 w-12 rounded-full bg-gradient-to-r from-sky-300 via-emerald-200 to-slate-500" />
              <h3 className="mb-3 text-lg font-medium text-white">{lab.title}</h3>
              <p className="text-sm leading-6 text-slate-300">{lab.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

