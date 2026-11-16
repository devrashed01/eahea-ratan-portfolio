import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GitBranch, Search, CornerDownLeft } from 'lucide-react'

type Pr = { n: number; state: 'open' | 'checks' | 'merged' | 'failing' }
type Task = { ticket: string; branch: string; repo: string; color: string; pr?: Pr; claude: 'working' | 'waiting' | 'idle'; note: string }

const tasks: Task[] = [
  { ticket: 'ABC-212', branch: 'gift-card-balance', repo: 'web', color: '#8ab4ff', pr: { n: 482, state: 'open' }, claude: 'waiting', note: 'balance check on widget' },
  { ticket: 'ABC-219', branch: 'waitlist-capacity', repo: 'web', color: '#8ab4ff', pr: { n: 487, state: 'checks' }, claude: 'working', note: 'capacity rules + tests' },
  { ticket: 'ABC-224', branch: 'timetable-rangeerror', repo: 'portal', color: '#ff6a3d', pr: { n: 131, state: 'merged' }, claude: 'idle', note: 'ready for cleanup' },
  { ticket: 'ABC-230', branch: 'pdf-import', repo: 'admin', color: '#d4ff3a', claude: 'idle', note: 'not started' },
  { ticket: 'ABC-233', branch: 'i18n-sv-dates', repo: 'widget', color: '#c792ea', pr: { n: 77, state: 'failing' }, claude: 'waiting', note: 'Vitest failing on sv-SE' },
]

const prStyle: Record<Pr['state'], string> = {
  open: 'text-[#28c840] border-[#28c840]/40',
  checks: 'text-[#febc2e] border-[#febc2e]/40',
  merged: 'text-[#c792ea] border-[#c792ea]/40',
  failing: 'text-ember border-ember/40',
}

const claudeDot: Record<Task['claude'], string> = { working: 'bg-signal animate-pulse', waiting: 'bg-ember', idle: 'bg-dim' }

/** A miniature wk switcher: type to filter tasks, ↵ to "open" one in its three-pane workspace. Fake data. */
export function WkDemo() {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [opened, setOpened] = useState<Task | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const typedOnce = useRef(false)

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return tasks
    return tasks.filter((t) => [t.ticket, t.branch, t.repo, t.note].some((f) => f.toLowerCase().includes(s)))
  }, [q])

  // Type a query once when the demo scrolls into view.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || typedOnce.current) return
      typedOnce.current = true
      '219'.split('').forEach((_, i) => setTimeout(() => setQ('219'.slice(0, i + 1)), 600 + 260 * i))
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const current = list[Math.min(sel, list.length - 1)]
  const open = (t?: Task) => t && setOpened(t)

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-ink-2 shadow-[0_40px_120px_-40px_rgba(138,180,255,0.25)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-mute">wk — ⌥Space</span>
        <span className="ml-auto rounded-full bg-ink-3 px-2 py-0.5 font-mono text-[10px] text-mute">2 Claude waiting</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!opened ? (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
            <label className="flex items-center gap-2 rounded-lg border border-line bg-ink px-3 py-2.5 focus-within:border-signal">
              <Search size={15} className="text-dim" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  setSel(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
                  if (e.key === 'Enter') open(current)
                }}
                placeholder="ticket, branch, repo or session…"
                aria-label="Search tasks"
                className="w-full bg-transparent font-mono text-sm text-paper outline-none placeholder:text-dim"
              />
            </label>

            <ul className="mt-3 min-h-[232px] space-y-1.5">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-dim">No task matches “{q}”.</li>}
              {list.map((t, i) => (
                <li key={t.ticket}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={() => open(t)}
                    className={'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ' + (i === sel ? 'bg-ink-3' : 'hover:bg-ink-3/50')}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 truncate text-sm">
                        <GitBranch size={12} className="shrink-0 text-dim" />
                        <span className="text-mute">{t.repo}/</span>
                        {t.branch}
                      </p>
                      <p className="truncate font-mono text-[11px] text-dim">
                        {t.ticket} · {t.note}
                      </p>
                    </div>
                    {t.pr && <span className={'rounded-full border px-1.5 py-0.5 font-mono text-[10px] ' + prStyle[t.pr.state]}>#{t.pr.n}</span>}
                    <span className={'h-2 w-2 shrink-0 rounded-full ' + claudeDot[t.claude]} title={`Claude ${t.claude}`} />
                  </button>
                </li>
              ))}
            </ul>

            <p className="mt-3 flex items-center gap-3 font-mono text-[11px] text-dim">
              <span className="inline-flex items-center gap-1"><CornerDownLeft size={11} /> open</span>
              <span>↑↓ move</span>
              <span>⌘K actions</span>
              <span className="ml-auto">try “cleanup”, “web”, “233”</span>
            </p>
          </motion.div>
        ) : (
          <motion.div key="ws" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
            <p className="mb-3 font-mono text-[11px] text-dim">
              <span className="text-signal">●</span> {opened.repo}-{opened.branch} · worktree · {opened.ticket}
            </p>
            <div className="grid h-[262px] grid-cols-[1.4fr_1fr] grid-rows-2 gap-1.5 font-mono text-[11px] leading-relaxed">
              <Pane title="claude" className="row-span-2">
                <p className="text-dim">resuming latest session…</p>
                <p className="mt-1 text-paper">&gt; Picking up {opened.ticket}: {opened.note}.</p>
                <p className="mt-1 text-mute">Last step: tests written, 1 failing.</p>
                <p className="caret mt-1 text-signal">Shall I fix it?</p>
              </Pane>
              <Pane title="server">
                <p className="text-mute">$ yarn dev</p>
                <p className="text-[#28c840]">ready on :5173</p>
              </Pane>
              <Pane title="git">
                <p className="text-mute">{opened.branch}</p>
                <p className="text-dim">↑2 unpushed · 1 modified</p>
                {opened.pr && <p className={prStyle[opened.pr.state].split(' ')[0]}>PR #{opened.pr.n} · {opened.pr.state}</p>}
              </Pane>
            </div>
            <button onClick={() => setOpened(null)} className="mt-3 w-full rounded-lg bg-signal px-4 py-2.5 text-sm font-medium text-ink transition-all hover:brightness-110 active:scale-[0.98]">
              Back to switcher
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Pane({ title, className = '', children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={'overflow-hidden rounded-md border border-line bg-ink p-2.5 ' + className}>
      <p className="mb-1.5 text-[10px] tracking-wider text-dim uppercase">{title}</p>
      {children}
    </div>
  )
}
