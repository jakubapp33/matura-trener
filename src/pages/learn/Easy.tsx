import { useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { subjectStyle, TopBar } from '../../components/ui'
import { EPOCH_BY_ID, EPOCHS, epochQuiz } from '../../learn/epochs'
import { Flashcards, type Card } from '../../learn/Flashcards'
import { FORMULAS } from '../../learn/formulas'
import { ScoreBadge, useLearn } from '../../learn/hooks'
import { Quiz } from '../../learn/Quiz'
import { READING_BY_ID } from '../../learn/readings'
import { READING_SHORT } from '../../learn/readings-short'
import { TENSES, tenseQuiz } from '../../learn/tenses'
import { VOCAB } from '../../learn/vocab'

type Mode = 'learn' | 'cards' | 'quiz'

/** Przełącznik: Ucz się / Fiszki / Quiz */
function ModeChips({ mode, setMode, quiz = true, score }: { mode: Mode; setMode: (m: Mode) => void; quiz?: boolean; score?: ReactNode }) {
  return (
    <div className="chips seg" style={{ margin: '10px 0' }}>
      <button className={`chip${mode === 'learn' ? ' on' : ''}`} onClick={() => setMode('learn')}>
        📖 Ucz się
      </button>
      <button className={`chip${mode === 'cards' ? ' on' : ''}`} onClick={() => setMode('cards')}>
        🃏 Fiszki
      </button>
      {quiz && (
        <button className={`chip${mode === 'quiz' ? ' on' : ''}`} onClick={() => setMode('quiz')}>
          🎯 Quiz {score}
        </button>
      )}
    </div>
  )
}

/* ───────────── Polski: epoki ───────────── */

export function EpochList() {
  const learn = useLearn()
  const [mode, setMode] = useState<Mode>('learn')
  const quiz = useMemo(() => epochQuiz(), [])
  const cards: Card[] = useMemo(
    () => [
      ...EPOCHS.map((e) => ({ front: `${e.name} – hasło epoki?`, back: e.motto, extra: e.years })),
      ...EPOCHS.map((e) => ({ front: `${e.name} – lata?`, back: e.years })),
      ...EPOCHS.flatMap((e) => e.terms.map(([t, d]) => ({ front: t, back: d, extra: e.name }))),
    ],
    [],
  )
  return (
    <div style={subjectStyle('polski')}>
      <TopBar title="Epoki literackie" />
      <p className="muted small" style={{ marginTop: 0 }}>
        Od antyku do dziś. Każda epoka: jedno hasło do zapamiętania, o co chodziło, pojęcia i lektury.
      </p>
      <ModeChips mode={mode} setMode={setMode} score={<ScoreBadge r={learn.get('epoki:quiz')} />} />
      {mode === 'learn' && (
        <div className="timeline">
          {EPOCHS.map((e, i) => (
            <Link key={e.id} to={`/nauka/epoki/${e.id}`} className="card row tl-item">
              <span className="tl-num">{i + 1}</span>
              <div className="grow">
                <b>{e.name}</b>
                <div className="muted small">{e.years}</div>
                <div className="small" style={{ marginTop: 4 }}>
                  {e.motto}
                </div>
              </div>
              <span className="chev">›</span>
            </Link>
          ))}
        </div>
      )}
      {mode === 'cards' && <Flashcards id="epoki:fiszki" cards={cards} />}
      {mode === 'quiz' && <Quiz id="epoki:quiz" exercises={quiz} limit={12} />}
    </div>
  )
}

export function EpochPage() {
  const { id } = useParams()
  const e = id ? EPOCH_BY_ID.get(id) : undefined
  if (!e) return <Navigate to="/nauka/epoki" />
  const i = EPOCHS.indexOf(e)
  const prev = EPOCHS[i - 1]
  const next = EPOCHS[i + 1]
  return (
    <div style={subjectStyle('polski')}>
      <TopBar title={e.name} />
      <div className="read-meta">
        <span className="pill">{e.years}</span>
      </div>
      <div className="motto">„{e.motto}”</div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>O co chodziło?</h3>
        <p style={{ margin: 0 }}>{e.idea}</p>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Najważniejsze cechy</h3>
        <div className="rich">
          <ul>
            {e.traits.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Pojęcia</h3>
        <div className="list" style={{ gap: 6 }}>
          {e.terms.map(([t, d]) => (
            <div key={t} className="small">
              <b>{t}</b> – {d}
            </div>
          ))}
        </div>
      </div>
      <div className="tip">💡 {e.remember}</div>
      {e.readings.length > 0 && (
        <>
          <h2>Lektury z tej epoki</h2>
          <div className="list">
            {e.readings.map((rid) => {
              const r = READING_BY_ID.get(rid)
              if (!r) return null
              return (
                <Link key={rid} to={`/nauka/lektury/${rid}`} className="card row">
                  <div className="grow">
                    <b>{r.title}</b>
                    <div className="muted small">{r.author}</div>
                    {READING_SHORT[rid] && <div className="small" style={{ marginTop: 4 }}>{READING_SHORT[rid][1]}</div>}
                  </div>
                  <span className="chev">›</span>
                </Link>
              )
            })}
          </div>
        </>
      )}
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Autorzy i dzieła</h3>
        <div className="rich">
          <ul>
            {e.authors.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid2" style={{ marginTop: 12 }}>
        {prev ? (
          <Link to={`/nauka/epoki/${prev.id}`} className="btn">
            ‹ {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/nauka/epoki/${next.id}`} className="btn">
            {next.name} ›
          </Link>
        )}
      </div>
    </div>
  )
}

/* ───────────── Matematyka: wzory ───────────── */

export function FormulasPage() {
  const [group, setGroup] = useState<string>('all')
  const [mode, setMode] = useState<Mode>('learn')
  const groups = useMemo(() => (group === 'all' ? FORMULAS : FORMULAS.filter((g) => g.id === group)), [group])
  const cards: Card[] = useMemo(() => groups.flatMap((g) => g.items.map((f) => ({ front: f.name, back: f.f, extra: f.plain }))), [groups])
  return (
    <div style={subjectStyle('matematyka')}>
      <TopBar title="Najważniejsze wzory" />
      <div className="tip">
        💡 Na maturze dostaniesz kartę wybranych wzorów – ale musisz wiedzieć, <b>kiedy</b> którego użyć. Tu każdy wzór ma wyjaśnienie po ludzku i przykład.
      </div>
      <div className="chips scroll-x">
        <button className={`chip${group === 'all' ? ' on' : ''}`} onClick={() => setGroup('all')}>
          Wszystkie
        </button>
        {FORMULAS.map((g) => (
          <button key={g.id} className={`chip${group === g.id ? ' on' : ''}`} onClick={() => setGroup(g.id)}>
            {g.name}
          </button>
        ))}
      </div>
      <ModeChips mode={mode} setMode={setMode} quiz={false} />
      {mode === 'learn' &&
        groups.map((g) => (
          <div key={g.id}>
            <h2 className="row" style={{ gap: 8 }}>
              <span className="formula-ico">{g.ico}</span> {g.name}
            </h2>
            {g.tip && <div className="tip">💡 {g.tip}</div>}
            <div className="list" style={{ gap: 8 }}>
              {g.items.map((f) => (
                <div key={f.name} className="card formula">
                  <div className="muted small">{f.name}</div>
                  <div className="formula-f">{f.f}</div>
                  <div className="small">{f.plain}</div>
                  {f.ex && <div className="formula-ex small">np. {f.ex}</div>}
                </div>
              ))}
            </div>
          </div>
        ))}
      {mode === 'cards' && <Flashcards key={group} id={`wzory:${group}`} cards={cards} />}
    </div>
  )
}

/* ───────────── Angielski: czasy ───────────── */

export function TensesPage() {
  const learn = useLearn()
  const [mode, setMode] = useState<Mode>('learn')
  const quiz = useMemo(() => tenseQuiz(), [])
  const cards: Card[] = useMemo(
    () => [
      ...TENSES.map((t) => ({ front: `Kiedy używasz: ${t.name}?`, back: t.when, extra: t.form[0] })),
      ...TENSES.map((t) => ({ front: `Słowa-klucze: ${t.signals.slice(0, 4).join(', ')}`, back: t.name })),
    ],
    [],
  )
  const groups = ['Teraźniejszość', 'Przeszłość', 'Przyszłość'] as const
  return (
    <div style={subjectStyle('angielski')}>
      <TopBar title="Czasy – ściąga" />
      <p className="muted small" style={{ marginTop: 0 }}>
        Wszystkie czasy w jednym miejscu: kiedy użyć, jak zbudować, słowa-podpowiedzi i skojarzenie. Dłuższe lekcje z ćwiczeniami są w „Gramatyce”.
      </p>
      <ModeChips mode={mode} setMode={setMode} score={<ScoreBadge r={learn.get('czasy:quiz')} />} />
      {mode === 'learn' &&
        groups.map((g) => (
          <div key={g}>
            <h2>{g}</h2>
            <div className="list" style={{ gap: 10 }}>
              {TENSES.filter((t) => t.time === g).map((t) => (
                <details key={t.id} className="card tense">
                  <summary>
                    <b>{t.name}</b>
                    <div className="small muted">{t.when}</div>
                  </summary>
                  <div className="table-wrap" style={{ marginTop: 8 }}>
                    <table className="form-table">
                      <tbody>
                        <tr>
                          <th>+</th>
                          <td>{t.form[0]}</td>
                        </tr>
                        <tr>
                          <th>−</th>
                          <td>{t.form[1]}</td>
                        </tr>
                        <tr>
                          <th>?</th>
                          <td>{t.form[2]}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="chips" style={{ flexWrap: 'wrap', margin: '8px 0' }}>
                    {t.signals.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="examples">
                    {t.examples.map(([en, pl]) => (
                      <div key={en} className="ex">
                        <div>{en}</div>
                        <div className="muted small">{pl}</div>
                      </div>
                    ))}
                  </div>
                  <div className="tip">💡 {t.hook}</div>
                  <Link to={`/nauka/gramatyka/${t.lesson}`} className="small">
                    Lekcja z ćwiczeniami ›
                  </Link>
                </details>
              ))}
            </div>
          </div>
        ))}
      {mode === 'cards' && <Flashcards id="czasy:fiszki" cards={cards} />}
      {mode === 'quiz' && <Quiz id="czasy:quiz" exercises={quiz} limit={12} />}
    </div>
  )
}

/* ───────────── Angielski: słówka ───────────── */

export function VocabPage() {
  const [topic, setTopic] = useState(VOCAB[0].id)
  const [mode, setMode] = useState<Mode>('learn')
  const [dir, setDir] = useState<'en' | 'pl'>('en')
  const t = VOCAB.find((x) => x.id === topic)!
  const cards: Card[] = useMemo(() => t.words.map(([en, pl]) => (dir === 'en' ? { front: en, back: pl } : { front: pl, back: en })), [t, dir])
  return (
    <div style={subjectStyle('angielski')}>
      <TopBar title="Słówka" />
      <p className="muted small" style={{ marginTop: 0 }}>
        Słownictwo z tematów maturalnych. Ucz się fiszkami po kilka minut dziennie – to działa lepiej niż godzina raz w tygodniu.
      </p>
      <div className="chips scroll-x">
        {VOCAB.map((v) => (
          <button key={v.id} className={`chip${topic === v.id ? ' on' : ''}`} onClick={() => setTopic(v.id)}>
            {v.ico} {v.name}
          </button>
        ))}
      </div>
      <ModeChips mode={mode} setMode={setMode} quiz={false} />
      {mode === 'learn' && (
        <div className="card">
          <div className="vocab">
            {t.words.map(([en, pl]) => (
              <div key={en} className="vocab-row">
                <b>{en}</b>
                <span className="muted">{pl}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {mode === 'cards' && (
        <>
          <div className="chips" style={{ marginBottom: 10 }}>
            <button className={`chip${dir === 'en' ? ' on' : ''}`} onClick={() => setDir('en')}>
              EN → PL
            </button>
            <button className={`chip${dir === 'pl' ? ' on' : ''}`} onClick={() => setDir('pl')}>
              PL → EN
            </button>
          </div>
          <Flashcards key={topic + dir} id={`slowka:${topic}`} cards={cards} />
        </>
      )}
    </div>
  )
}
