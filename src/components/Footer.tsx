import { Linkedin, Mail, Phone } from 'lucide-react'

export function Footer() {
  return <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
    <div><span className="font-medium text-slate-200">© {new Date().getFullYear()} Salman Faris A</span></div>
    <div className="flex items-center gap-5"><a href="mailto:salmanfaris00785@gmail.com" className="inline-flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4" />Email</a><a href="https://www.linkedin.com/in/salmanfaris-abdulhakkim?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_ios" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white"><Linkedin className="h-4 w-4" />LinkedIn</a><a href="tel:+919566685835" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" />Call</a></div>
  </div></footer>
}
