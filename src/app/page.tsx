import { existsSync } from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import Terminal from './terminal'
import SectionNav from './section-nav'

const projects = [
  {
    name: 'RoomieLedger',
    description: 'Split shared expenses with roommates and see who owes whom, without maintaining a spreadsheet.',
    tools: ['TypeScript', 'CSS'],
    repo: null,
  },
  {
    name: 'CUDA SAXPY benchmark',
    description: 'How does memory access affect GPU throughput? This benchmark compares scalar and vectorized kernels on a Tesla T4, checks their output against a CPU reference, and profiles them with Nsight Compute.',
    tools: ['CUDA', 'Nsight Compute'],
    repo: 'cuda-saxpy-benchmark',
  },
]

export default function HomePage() {
  const hasPortrait = existsSync(path.join(process.cwd(), 'public/photos/portrait.jpg'))

  return (
    <main className="px-6 pt-8 pb-24 sm:px-12 md:grid md:grid-cols-[2fr_3fr] md:items-start md:gap-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-[4vw] lg:px-6 md:py-0">
      <aside className="md:sticky md:top-0 md:self-start md:min-h-dvh">
        <div className="space-y-5 md:pt-8 md:pb-20">
          <div className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-full border border-zinc-700 bg-[#202627]">
            {hasPortrait ? (
              <Image src="/photos/portrait.jpg" alt="Tim Zhuang" fill sizes="(min-width: 1024px) 384px, (min-width: 768px) 34vw, 95vw" className="object-cover" />
            ) : (
              <span className="text-xs text-zinc-400">Portrait placeholder</span>
            )}
          </div>
          <div>
            <h1 className="font-serif text-4xl tracking-tight">Tim Zhuang</h1>
            <p className="mt-2 text-base text-zinc-300">Software engineering student at UC Irvine.</p>
          </div>
          <SectionNav />
          <Terminal />
        </div>
      </aside>
        <nav aria-label="Contact" className="fixed inset-x-0 bottom-0 z-10 flex gap-6 border-t border-zinc-700 bg-[#141719] px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-sm text-accent md:inset-x-auto md:left-12 md:px-0 lg:left-6">
          <a href="https://github.com/Zimmyzhuang">GitHub</a>
          <a href="https://linkedin.com/in/timzhuang">LinkedIn</a>
          <a href="mailto:tim.zhuang4@gmail.com">Email</a>
        </nav>
      <div className="mt-16 min-w-0 md:mt-0 md:py-8">
        <section id="about" className="scroll-mt-10 border-t border-zinc-700 py-7">
          <h2 className="text-3xl font-semibold tracking-tight text-accent lg:text-4xl">About</h2>
          <p className="mt-5 font-serif text-3xl leading-snug">I build web tools and study how software performs on GPUs.</p>
          <p className="mt-4 max-w-prose leading-7 text-zinc-300">My projects range from tracking shared expenses to measuring how a graphics processor moves data through memory.</p>
        </section>
        <section id="experience" aria-labelledby="experience-heading" className="mt-12 scroll-mt-8 border-t border-zinc-700 pt-7">
          <h2 id="experience-heading" className="text-3xl font-semibold tracking-tight text-accent lg:text-4xl">Experience</h2>
          <p className="mt-4 text-sm text-zinc-400">Experience details haven’t been added yet.</p>
        </section>
        <section id="projects" className="min-h-[calc(100svh-4rem)] mt-12 scroll-mt-8 border-t border-zinc-700 pt-7">
          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-accent lg:text-4xl">Featured projects</h2>
          {projects.map(project => {
            const Row = project.repo ? 'a' : 'article'
            return (
            <Row key={project.name} href={project.repo ? `https://github.com/Zimmyzhuang/${project.repo}` : undefined} className={`block border-b border-zinc-700 px-3 py-7 ${project.repo ? "group hover:bg-[#202627] hover:no-underline focus-visible:bg-[#202627]" : ""}`}>
              <h3 className="flex justify-between gap-4 font-serif text-3xl group-hover:text-accent">{project.name}{project.repo && <span aria-hidden="true" className="text-xl text-accent">↗</span>}</h3>
              <p className="mt-3 max-w-prose leading-7 text-zinc-300">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">{project.tools.map(tool => <li key={tool} className="rounded-full border border-accent/30 px-3 py-1 text-xs text-accent">{tool}</li>)}</ul>
            </Row>
            )
          })}
          <a className="mt-6 inline-block text-sm text-accent" href="https://github.com/Zimmyzhuang?tab=repositories">All repositories ↗</a>
        </section>
      </div>
    </main>
  )
}
