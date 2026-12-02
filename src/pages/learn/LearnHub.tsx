import { Link, useSearchParams } from 'react-router'
import { SUBJECT_BADGE, subjectStyle } from '../../components/ui'
import { EPOCHS } from '../../learn/epochs'
import { FORMULA_COUNT, FORMULAS } from '../../learn/formulas'
import { GRAMMAR } from '../../learn/grammar'
import { useLearn } from '../../learn/hooks'
import { MATH } from '../../learn/math'
import { ORAL_PL } from '../../learn/oral-pl'
import { TERMS } from '../../learn/polish-extra'
import { READINGS } from '../../learn/readings'
import { TENSES } from '../../learn/tenses'
import { VOCAB, VOCAB_COUNT } from '../../learn/vocab'
import type { Subject } from '../../types'

interface Entry {
  to: string
  ico: string
  title: string
  sub: string
  ids?: string[]
}

interface Group {
  label: string
  entries: Entry[]
}

const SUBJECTS: { id: Subject; name: string }[] = [
  { id: 'polski', name: 'Polski' },
  { id: 'angielski', name: 'Angielski' },
  { id: 'matematyka', name: 'Matma' },
]

const STORE_KEY = 'nauka-przedmiot'

const termCount = TERMS.reduce((s, g) => s + g.terms.length, 0)

/** Sekcje Nauki pogrupowane: najpierw podstawy „do zapamiętania”, potem więcej. */
const CONTENT: Record<Subject, Group[]> = {
  polski: [
    {
      label: 'Podstawy – zacznij tutaj',
      entries: [
        { to: '/nauka/epoki', ico: '🏛️', title: 'Epoki literackie', sub: `${EPOCHS.length} epok od antyku do dziś: hasło, cechy, lektury` },
        { to: '/nauka/lektury', ico: '📚', title: 'Lektury i streszczenia', sub: `${READINGS.length} lektur: w pigułce, pełne streszczenie, bohaterowie, quiz`, ids: READINGS.map((r) => `lek:${r.id}`) },
        { to: '/nauka/pojecia', ico: '🔤', title: 'Słówka i pojęcia', sub: `${termCount} pojęć: środki stylistyczne, gatunki – z fiszkami`, ids: TERMS.map((t) => `term:${t.id}`) },
      ],
    },
    {
      label: 'Do egzaminu',
      entries: [
        { to: '/nauka/poradnik', ico: '📝', title: 'Jak zdać pisemny', sub: 'typy zadań, plan wypracowania, przydatne zwroty' },
        { to: '/nauka/ustna/polski', ico: '🗣️', title: 'Matura ustna', sub: `${ORAL_PL.length} pytań jawnych CKE, zegar, nagrywanie`, ids: ORAL_PL.map((o) => `ustny-pl:${o.n}`) },
      ],
    },
  ],
  angielski: [
    {
      label: 'Podstawy – zacznij tutaj',
      entries: [
        { to: '/nauka/czasy', ico: '⏱️', title: 'Czasy – ściąga', sub: `${TENSES.length} czasów: kiedy, jak zbudować, słowa-klucze` },
        { to: '/nauka/slowka', ico: '🃏', title: 'Słówka', sub: `${VOCAB_COUNT} słówek z ${VOCAB.length} tematów maturalnych – fiszki`, ids: VOCAB.map((v) => `slowka:${v.id}`) },
      ],
    },
    {
      label: 'Więcej',
      entries: [
        { to: '/nauka/gramatyka', ico: '🧠', title: 'Gramatyka – lekcje', sub: `${GRAMMAR.length} lekcji z ćwiczeniami sprawdzanymi od razu`, ids: GRAMMAR.map((l) => `gram:${l.id}`) },
        { to: '/nauka/ustna/angielski', ico: '💬', title: 'Matura ustna', sub: 'symulacja: rozmowa, odgrywanie roli, ilustracja' },
      ],
    },
  ],
  matematyka: [
    {
      label: 'Podstawy – zacznij tutaj',
      entries: [{ to: '/nauka/wzory', ico: '📏', title: 'Najważniejsze wzory', sub: `${FORMULA_COUNT} wzorów w ${FORMULAS.length} działach, po ludzku i z przykładem` }],
    },
    {
      label: 'Więcej',
      entries: [
        { to: '/nauka/matematyka', ico: '📐', title: 'Typowe zadania i sposoby', sub: `${MATH.length} typów zadań: metoda, przykład, pułapki, trening`, ids: MATH.map((m) => `mat:${m.id}`) },
      ],
    },
  ],
}

function storedSubject(): Subject {
  try {
    const s = localStorage.getItem(STORE_KEY)
    if (s && s in CONTENT) return s as Subject
  } catch {
    /* tryb prywatny */
  }
  return 'polski'
}

export function LearnHub() {
  const learn = useLearn()
  const [params, setParams] = useSearchParams()
  const fromUrl = params.get('p')
  const subject: Subject = fromUrl && fromUrl in CONTENT ? (fromUrl as Subject) : storedSubject()
  const pick = (s: Subject) => {
    try {
      localStorage.setItem(STORE_KEY, s)
    } catch {
      /* tryb prywatny */
    }
    setParams({ p: s }, { replace: true })
  }

  return (
    <div style={subjectStyle(subject)}>
      <div className="topbar">
        <h1>Nauka</h1>
      </div>
      <div className="subject-switch">
        {SUBJECTS.map((s) => (
          <button key={s.id} className={subject === s.id ? 'on' : ''} style={subjectStyle(s.id)} onClick={() => pick(s.id)}>
            <span className="badge">{SUBJECT_BADGE[s.id]}</span>
            {s.name}
          </button>
        ))}
      </div>
      {CONTENT[subject].map((g) => (
        <div key={g.label}>
          <h2>{g.label}</h2>
          <div className="list">
            {g.entries.map((e) => {
              const done = e.ids ? e.ids.filter((id) => learn.has(id)).length : undefined
              return (
                <Link key={e.to} to={e.to} className="card row learn-tile">
                  <span className="learn-ico">{e.ico}</span>
                  <div className="grow">
                    <b>{e.title}</b>
                    <div className="muted small">{e.sub}</div>
                  </div>
                  {done !== undefined && (
                    <span className="muted small">
                      {done}/{e.ids!.length}
                    </span>
                  )}
                  <span className="chev">›</span>
                </Link>
              )
            })}
          </div>
        </div>
      ))}
      <div className="tip" style={{ marginTop: 16 }}>
        💡 Jak się uczyć, żeby zapamiętać: krótko, ale często (10–15 minut dziennie). Najpierw przeczytaj, potem sprawdź się fiszkami albo quizem. Samo
        przypominanie sobie utrwala wiedzę najlepiej.
      </div>
    </div>
  )
}
