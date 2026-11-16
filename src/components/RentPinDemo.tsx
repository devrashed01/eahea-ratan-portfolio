import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Phone, Navigation, Share2, X } from 'lucide-react'

type House = { id: number; x: number; y: number; hue: number; rent: string; service: string; rooms: string; status: 'New' | 'Called' | 'Visit Sat' | 'Too pricey'; features: string[] }

const seed: House[] = [
  { id: 1, x: 28, y: 30, hue: 18, rent: '৳18,000', service: '৳2,000', rooms: '2 bed · 2 bath', status: 'Called', features: ['Line gas', 'Lift'] },
  { id: 2, x: 64, y: 22, hue: 200, rent: '৳25,000', service: '৳3,500', rooms: '3 bed · 2 bath', status: 'Visit Sat', features: ['Lift', 'Parking', 'Generator'] },
  { id: 3, x: 46, y: 56, hue: 95, rent: '৳14,500', service: '৳1,500', rooms: '2 bed · 1 bath', status: 'New', features: ['Line gas'] },
  { id: 4, x: 74, y: 64, hue: 320, rent: '৳32,000', service: '৳4,000', rooms: '3 bed · 3 bath', status: 'Too pricey', features: ['Lift', 'Parking'] },
]

const extra: House = { id: 5, x: 22, y: 72, hue: 45, rent: '৳20,000', service: '৳2,500', rooms: '2 bed · 2 bath', status: 'New', features: ['Line gas', 'Parking'] }

/** A tiny RentPin: gate photos become pins on a map; tap one for its card, or "snap" a new gate. Fake data. */
export function RentPinDemo() {
  const [houses, setHouses] = useState(seed)
  const [sel, setSel] = useState<House | null>(null)
  const [reading, setReading] = useState(false)

  const snap = () => {
    if (reading || houses.some((h) => h.id === extra.id)) return
    setSel(null)
    setReading(true)
    setTimeout(() => {
      setHouses((h) => [...h, extra])
      setReading(false)
      setSel(extra)
    }, 1400)
  }
  const added = houses.some((h) => h.id === extra.id)

  return (
    <div className="flex justify-center rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_20%,#1f2a1a,#0b0b0a_70%)] p-6 shadow-[0_40px_120px_-40px_rgba(212,255,58,0.2)]">
      <div className="relative h-[520px] w-[270px] overflow-hidden rounded-[38px] border-[6px] border-[#2b2b28] bg-[#e9e4d8] text-ink">
        {/* Map */}
        <svg viewBox="0 0 100 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <rect width="100" height="180" fill="#ece7dc" />
          <path d="M-5 40 L105 52 M-5 110 L105 96 M38 -5 L30 185 M78 -5 L84 185" stroke="#fff" strokeWidth="5" fill="none" />
          <path d="M-5 75 Q50 70 105 80 M10 140 L95 150" stroke="#fff" strokeWidth="2.5" fill="none" />
          <rect x="44" y="118" width="22" height="16" rx="3" fill="#cfe3c4" />
          <ellipse cx="14" cy="18" rx="10" ry="6" fill="#bcd7e8" />
        </svg>

        <div className="absolute inset-x-3 top-8 flex items-center justify-between rounded-full bg-white/90 px-3 py-1.5 text-[11px] shadow">
          <span className="font-semibold">RentPin</span>
          <span className="text-ink/50">{houses.length} houses · Mirpur</span>
        </div>

        {houses.map((h) => (
          <motion.button
            key={h.id}
            initial={h.id === extra.id ? { scale: 0, y: -20 } : false}
            animate={{ scale: sel?.id === h.id ? 1.18 : 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            onClick={() => setSel(h)}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            aria-label={`House ${h.id}, ${h.rent}`}
          >
            <span
              className={'block h-10 w-10 rounded-lg border-2 shadow-lg ' + (sel?.id === h.id ? 'border-signal' : 'border-white')}
              style={{ background: `repeating-linear-gradient(90deg, hsl(${h.hue} 35% 38%) 0 3px, hsl(${h.hue} 30% 28%) 3px 6px)` }}
            >
              <span className="mx-auto mt-3 block w-6 rounded-sm bg-white/90 py-px text-center text-[6px] font-bold">TO-LET</span>
            </span>
            <span className="mx-auto block h-2 w-0.5 bg-ink/60" />
          </motion.button>
        ))}

        <AnimatePresence>
          {reading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center bg-ink/70 text-paper">
              <div className="text-center">
                <Camera className="mx-auto" />
                <p className="mt-2 text-sm">Saved with location</p>
                <p className="mt-1 font-mono text-[11px] text-signal">reading the number on the sign…</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {sel ? (
            <motion.div
              key={sel.id}
              initial={{ y: 160 }}
              animate={{ y: 0 }}
              exit={{ y: 160 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white px-4 pt-3 pb-5 shadow-[0_-10px_30px_rgba(0,0,0,0.15)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-lg leading-tight font-semibold">
                    {sel.rent} <span className="text-xs font-normal text-ink/50">+ {sel.service} service</span>
                  </p>
                  <p className="text-xs text-ink/60">{sel.rooms}</p>
                </div>
                <button onClick={() => setSel(null)} aria-label="Close card" className="rounded-full bg-ink/5 p-1">
                  <X size={14} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] text-signal">{sel.status}</span>
                {sel.features.map((f) => (
                  <span key={f} className="rounded-full bg-ink/5 px-2 py-0.5 text-[10px]">{f}</span>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px]">
                {[{ i: Phone, l: 'Call' }, { i: Navigation, l: 'Directions' }, { i: Share2, l: 'Share' }].map(({ i: I, l }) => (
                  <span key={l} className="flex flex-col items-center gap-1 rounded-xl bg-ink/5 py-2">
                    <I size={14} />
                    {l}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            !reading && (
              <motion.button
                key="snap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={added ? () => setSel(extra) : snap}
                className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-xl"
              >
                <Camera size={16} className="text-signal" />
                {added ? 'Tap a pin' : 'Snap a gate'}
              </motion.button>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
