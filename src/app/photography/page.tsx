import Link from 'next/link'

export const metadata = { title: 'Photography · Tim Zhuang' }

export default function PhotographyPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <Link href="/" className="text-accent">← Tim Zhuang</Link>
      <h1 className="mt-12 font-serif text-5xl">Photography</h1>
      <p className="mt-5 text-zinc-300">No photo collections have been added yet.</p>
    </main>
  )
}
