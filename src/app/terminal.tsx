'use client'

import { useEffect, useRef, useState } from 'react'

const introCommand = 'cat field-notes.txt'
const introNote = 'On my desk: a roommate ledger and a GPU memory puzzle.'
const introLength = introCommand.length + introNote.length

function Prompt() {
  return <span aria-hidden="true" className="select-none whitespace-nowrap text-accent">tim@portfolio <span className="text-[#b7c7b0]">work</span> %</span>
}

export default function Terminal() {
  const [typed, setTyped] = useState(0)
  const [showIntro, setShowIntro] = useState(true)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<{ command: string; reply: string }[]>([])
  const transcript = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finish = () => { if (motion.matches) setTyped(introLength) }
    finish()
    motion.addEventListener('change', finish)
    return () => motion.removeEventListener('change', finish)
  }, [])

  useEffect(() => {
    if (typed >= introLength) return
    const previous = (introCommand + introNote)[typed - 1]
    const delay = typed === introCommand.length ? 260 : previous === ':' ? 160 : previous === ' ' ? 58 : 27 + typed % 4 * 8
    const timer = window.setTimeout(() => setTyped(count => Math.min(count + 1, introLength)), delay)
    return () => window.clearTimeout(timer)
  }, [typed])

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight
  }, [history])

  return (
    <section aria-label="Portfolio terminal" className="portfolio-terminal overflow-hidden rounded-xl border border-[#494048] bg-[#161419] text-[13px] leading-5 text-zinc-200">
      <header className="relative flex items-center justify-center border-b border-[#494048] bg-[#29252c] px-12 py-2">
        <span aria-hidden="true" className="absolute left-3 flex gap-1">
          <i className="h-2 w-2 rounded-full bg-accent" />
          <i className="h-2 w-2 rounded-full bg-[#cbb998]" />
          <i className="h-2 w-2 rounded-full bg-[#acbca6]" />
        </span>
        <h2 className="text-xs text-zinc-300">~/work — portfolio</h2>
      </header>
      <div ref={transcript} className="h-44 overflow-y-auto overscroll-contain break-words px-3 py-3">
        {showIntro && (
          <>
            <p className="sr-only">{introCommand}. {introNote}</p>
            <div aria-hidden="true">
              <p><Prompt /> {introCommand.slice(0, typed)}{typed < introCommand.length && <span className="text-accent">▍</span>}</p>
              <p className="text-[#b7c7b0]">{introNote.slice(0, Math.max(0, typed - introCommand.length))}{typed >= introCommand.length && typed < introLength && <span className="text-accent">▍</span>}</p>
            </div>
          </>
        )}
        <div role="log" aria-label="Command history">
          {history.map(({ command, reply }, index) => (
            <div key={index}>
              <p><Prompt /> {command}</p>
              <p className="text-[#bccada]">{reply}</p>
            </div>
          ))}
        </div>
        <form className="flex items-baseline gap-[1ch]" onSubmit={event => {
        event.preventDefault()
        const command = input.trim()
        if (!command) return
        setTyped(introLength)
        setInput('')
        const action = command.toLowerCase()
        if (action === 'clear') {
          setShowIntro(false)
          setHistory([])
          return
        }
        let reply = 'Unknown command. Type help for the list.'
        if (['about', 'experience', 'projects'].includes(action)) {
          window.location.hash = action
          reply = 'Opened ' + action + '.'
        } else if (action === 'help') {
          reply = 'Commands: about, experience, projects, clear'
        } else if (action === introCommand) {
          reply = introNote
        }
        setHistory(entries => [...entries, { command, reply }])
      }}>
        <Prompt />
        <input aria-label="Terminal command" value={input} onFocus={() => setTyped(introLength)} onChange={event => setInput(event.target.value)} placeholder="Type help" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" className="min-w-0 flex-1 bg-transparent px-1 caret-accent placeholder:text-zinc-400 focus-visible:outline-accent" />
        </form>
      </div>
    </section>
  )
}
