'use client'

import { useEffect, useState } from 'react'

const sections = ['About', 'Experience', 'Projects'] as const

export default function SectionNav() {
  const [active, setActive] = useState('about')

  useEffect(() => {
    function update() {
      let current = 'about'
      for (const label of sections) {
        const id = label.toLowerCase()
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 80) current = id
      }
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'projects' : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav aria-label="Page sections" className="flex gap-6 md:flex-col md:gap-3">
      {sections.map(label => {
        const id = label.toLowerCase()
        return <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="w-fit text-zinc-400 aria-[current=location]:text-accent aria-[current=location]:underline underline-offset-4">{label}</a>
      })}
    </nav>
  )
}
