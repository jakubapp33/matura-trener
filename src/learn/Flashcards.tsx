import { useMemo, useState } from 'react'
import { saveLearn } from '../db/progress'

export interface Card {
  /** pytanie / hasło na przodzie */
  front: string
  /** odpowiedź na odwrocie */
  back: string
  /** dopisek pod odpowiedzią (przykład, skojarzenie) */
  extra?: string
}

function shuffle<T>(xs: T[]) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Fiszki: stuknij, żeby odwrócić, potem „Umiem” albo „Jeszcze nie”.
 * Karty „jeszcze nie” wracają na koniec talii, aż wszystkie będą umiane.
 * Wynik (ile umiałeś za pierwszym razem) trafia do postępu.
 */
export function Flashcards({ id, cards, limit = 20 }: { id: string; cards: Card[]; limit?: number }) {
  const [seed, setSeed] = useState(0)
  const deck = useMemo(() => shuffle(cards).slice(0, limit), [cards, limit, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const [queue, setQueue] = useState<number[]>(() => deck.map((_, i) => i))
  const [flipped, setFlipped] = useState(false)
  const [firstTry, setFirstTry] = useState(0)
  const [missed, setMissed] = useState<Set<number>>(new Set())

  const restart = () => {
    setSeed((s) => s + 1)
    setFlipped(false)
    setFirstTry(0)
    setMissed(new Set())
    setQueue(Array.from({ length: Math.min(limit, cards.length) }, (_, i) => i))
  }

  if (!queue.length) {
    const pct = Math.round((firstTry / deck.length) * 100)
    return (
      <div className="card flash-done">
        <b style={{ fontSize: 22 }}>
          {firstTry}/{deck.length}
        </b>
        <div className="muted small">tyle umiałeś od razu ({pct}%)</div>
        <p className="small">{pct >= 80 ? 'Świetnie! Wróć za kilka dni, żeby utrwalić.' : 'Przejrzyj jeszcze raz – za drugim razem pójdzie szybciej.'}</p>
        <button className="btn primary block" onClick={restart}>
          ↻ Nowa talia
        </button>
      </div>
    )
  }

  const cur = queue[0]
  const card = deck[cur]
  const answer = (known: boolean) => {
    setFlipped(false)
    if (known) {
      const nextFirst = missed.has(cur) ? firstTry : firstTry + 1
      setFirstTry(nextFirst)
      const rest = queue.slice(1)
      setQueue(rest)
      if (!rest.length) void saveLearn(id, nextFirst / deck.length)
    } else {
      setMissed((m) => new Set(m).add(cur))
      setQueue([...queue.slice(1), cur])
    }
  }

  return (
    <div>
      <div className="row muted small" style={{ marginBottom: 6 }}>
        <span className="grow">Zostało: {queue.length}</span>
        <span>Umiesz: {deck.length - queue.length}</span>
      </div>
      <button className={`flash${flipped ? ' flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
        {!flipped ? (
          <>
            <span className="flash-text">{card.front}</span>
            <span className="muted small">stuknij, żeby zobaczyć odpowiedź</span>
          </>
        ) : (
          <>
            <span className="muted small">{card.front}</span>
            <span className="flash-text">{card.back}</span>
            {card.extra && <span className="muted small">{card.extra}</span>}
          </>
        )}
      </button>
      <div className="grid2" style={{ marginTop: 10 }}>
        <button className="btn" onClick={() => answer(false)} disabled={!flipped}>
          ✗ Jeszcze nie
        </button>
        <button className="btn primary" onClick={() => answer(true)} disabled={!flipped}>
          ✓ Umiem
        </button>
      </div>
    </div>
  )
}
