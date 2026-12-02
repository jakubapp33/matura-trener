import { c, type Exercise } from './types'

export interface Tense {
  id: string
  name: string
  /** grupa na osi czasu */
  time: 'Teraźniejszość' | 'Przeszłość' | 'Przyszłość'
  /** kiedy używamy – prostymi słowami */
  when: string
  /** budowa: twierdzenie, przeczenie, pytanie */
  form: [string, string, string]
  /** słowa-podpowiedzi */
  signals: string[]
  /** przykłady [EN, PL] */
  examples: [string, string][]
  /** skojarzenie do zapamiętania */
  hook: string
  /** id lekcji z Gramatyki */
  lesson: string
}

export const TENSES: Tense[] = [
  {
    id: 'present-simple',
    name: 'Present Simple',
    time: 'Teraźniejszość',
    when: 'Coś dzieje się zawsze, regularnie albo jest faktem. Nawyki, plany lekcji, prawdy o świecie.',
    form: ['I work / he works', "I don't work / he doesn't work", 'Do you work? / Does he work?'],
    signals: ['always', 'usually', 'often', 'sometimes', 'never', 'every day', 'on Mondays'],
    examples: [
      ['I get up at 7 every day.', 'Wstaję o 7 codziennie.'],
      ['Water boils at 100°C.', 'Woda wrze w 100°C.'],
    ],
    hook: 'He, she, it – „s” na końcu dodaj mi! (he works, she likes)',
    lesson: 'present',
  },
  {
    id: 'present-continuous',
    name: 'Present Continuous',
    time: 'Teraźniejszość',
    when: 'Coś dzieje się TERAZ, w tej chwili albo w tym okresie. Też ustalone plany na najbliższą przyszłość.',
    form: ["I'm working / he's working", "I'm not working / he isn't working", 'Are you working? / Is he working?'],
    signals: ['now', 'right now', 'at the moment', 'Look!', 'Listen!', 'today', 'these days'],
    examples: [
      ["I'm reading a book now.", 'Teraz czytam książkę.'],
      ["We're meeting Tom tomorrow.", 'Jutro spotykamy się z Tomem (umówione).'],
    ],
    hook: 'be + -ing = „właśnie w trakcie”. Jak film, który leci teraz.',
    lesson: 'present',
  },
  {
    id: 'present-perfect',
    name: 'Present Perfect',
    time: 'Teraźniejszość',
    when: 'Coś stało się w przeszłości, ale NIE WIEMY KIEDY albo liczy się skutek teraz. Też doświadczenia życiowe i coś, co trwa do dziś (for, since).',
    form: ["I've done / he's done", "I haven't done / he hasn't done", 'Have you done? / Has he done?'],
    signals: ['ever', 'never', 'already', 'yet', 'just', 'for', 'since', 'so far', 'recently'],
    examples: [
      ["I've lost my keys.", 'Zgubiłem klucze (i nadal ich nie mam).'],
      ["She's lived here since 2020.", 'Mieszka tu od 2020 roku.'],
    ],
    hook: 'Most między przeszłością a teraz. Jeśli podajesz konkretną datę (yesterday, in 2020) – to już Past Simple!',
    lesson: 'perfect',
  },
  {
    id: 'present-perfect-continuous',
    name: 'Present Perfect Continuous',
    time: 'Teraźniejszość',
    when: 'Czynność trwa od jakiegoś czasu do teraz (albo właśnie się skończyła i widać skutki). Liczy się, JAK DŁUGO.',
    form: ["I've been working", "I haven't been working", 'Have you been working?'],
    signals: ['for two hours', 'since morning', 'all day', 'how long'],
    examples: [
      ["I've been waiting for an hour!", 'Czekam już godzinę!'],
      ["She's tired – she's been running.", 'Jest zmęczona – biegała.'],
    ],
    hook: 'have been + -ing = „i ciągle to trwa”.',
    lesson: 'perfect',
  },
  {
    id: 'past-simple',
    name: 'Past Simple',
    time: 'Przeszłość',
    when: 'Coś stało się i SKOŃCZYŁO SIĘ w przeszłości, a wiemy kiedy. Opowiadanie historii krok po kroku.',
    form: ['I worked / I went (nieregularne)', "I didn't work / I didn't go", 'Did you work? / Did you go?'],
    signals: ['yesterday', 'last week', 'ago', 'in 2019', 'when I was a child'],
    examples: [
      ['I visited London last year.', 'W zeszłym roku odwiedziłem Londyn.'],
      ['She went home two hours ago.', 'Poszła do domu dwie godziny temu.'],
    ],
    hook: 'Po „did” czasownik wraca do podstawy: did you GO (nie „did you went”).',
    lesson: 'past',
  },
  {
    id: 'past-continuous',
    name: 'Past Continuous',
    time: 'Przeszłość',
    when: 'Coś TRWAŁO w przeszłości, gdy coś innego się wydarzyło. Tło opowiadania.',
    form: ['I was working / they were working', "I wasn't working", 'Were you working?'],
    signals: ['while', 'when', 'at 8 pm yesterday', 'all evening'],
    examples: [
      ['I was having a shower when the phone rang.', 'Brałem prysznic, kiedy zadzwonił telefon.'],
      ['At 9 pm we were watching TV.', 'O 21 oglądaliśmy telewizję.'],
    ],
    hook: 'Długa czynność (Past Continuous) przerwana krótką (Past Simple).',
    lesson: 'past',
  },
  {
    id: 'past-perfect',
    name: 'Past Perfect',
    time: 'Przeszłość',
    when: 'Coś stało się JESZCZE WCZEŚNIEJ niż inna rzecz w przeszłości. „Zaprzeszły”.',
    form: ['I had done', "I hadn't done", 'Had you done?'],
    signals: ['before', 'after', 'by the time', 'already (w przeszłości)'],
    examples: [
      ['When I arrived, the train had left.', 'Kiedy dotarłem, pociąg już odjechał.'],
      ['She had never seen snow before.', 'Nigdy wcześniej nie widziała śniegu.'],
    ],
    hook: 'had + 3. forma = „przeszłość przeszłości”. Najpierw had, potem reszta historii.',
    lesson: 'pastperfect',
  },
  {
    id: 'used-to',
    name: 'used to',
    time: 'Przeszłość',
    when: 'Dawne nawyki lub stany, których już nie ma.',
    form: ['I used to play', "I didn't use to play", 'Did you use to play?'],
    signals: ['when I was young', 'as a child', 'in the past'],
    examples: [['I used to have long hair.', 'Kiedyś miałem długie włosy (teraz nie).']],
    hook: '„Kiedyś tak było, a teraz już nie”.',
    lesson: 'past',
  },
  {
    id: 'will',
    name: 'Future Simple (will)',
    time: 'Przyszłość',
    when: 'Decyzja podjęta w tej chwili, obietnica, przewidywanie „myślę, że…”, propozycja.',
    form: ["I'll help", "I won't help", 'Will you help?'],
    signals: ['I think', 'probably', 'maybe', 'I promise', 'tomorrow'],
    examples: [
      ["It's cold. I'll close the window.", 'Zimno. Zamknę okno (decyzja teraz).'],
      ['I think it will rain.', 'Myślę, że będzie padać.'],
    ],
    hook: 'will = spontanicznie, „w tej chwili postanawiam”.',
    lesson: 'future',
  },
  {
    id: 'going-to',
    name: 'be going to',
    time: 'Przyszłość',
    when: 'Zamiar zaplanowany wcześniej albo przewidywanie na podstawie tego, co widać.',
    form: ["I'm going to study", "I'm not going to study", 'Are you going to study?'],
    signals: ['plan', 'intend', 'Look at the clouds!'],
    examples: [
      ["I'm going to study medicine.", 'Zamierzam studiować medycynę.'],
      ["Look at the clouds! It's going to rain.", 'Spójrz na chmury! Będzie padać.'],
    ],
    hook: 'going to = „mam już plan w głowie” albo „widzę, że zaraz się stanie”.',
    lesson: 'future',
  },
  {
    id: 'future-continuous',
    name: 'Future Continuous',
    time: 'Przyszłość',
    when: 'Coś będzie w trakcie o konkretnej porze w przyszłości.',
    form: ["I'll be working", "I won't be working", 'Will you be working?'],
    signals: ['this time tomorrow', 'at 10 am tomorrow'],
    examples: [['This time tomorrow I will be flying to Paris.', 'Jutro o tej porze będę leciał do Paryża.']],
    hook: 'will be + -ing = „będę w trakcie”.',
    lesson: 'future',
  },
  {
    id: 'future-perfect',
    name: 'Future Perfect',
    time: 'Przyszłość',
    when: 'Coś będzie już skończone przed jakimś momentem w przyszłości.',
    form: ['I will have finished', "I won't have finished", 'Will you have finished?'],
    signals: ['by tomorrow', 'by the end of', 'by 2030'],
    examples: [['I will have finished the essay by Friday.', 'Skończę wypracowanie do piątku.']],
    hook: 'by + termin = „do tego czasu będzie zrobione”.',
    lesson: 'future',
  },
]

/** Quiz: dopasuj czas do sytuacji/słowa-klucza. */
export function tenseQuiz(): Exercise[] {
  const names = TENSES.map((t) => t.name)
  const opts = (right: string) => [right, ...names.filter((n) => n !== right).sort(() => Math.random() - 0.5).slice(0, 3)]
  const out: Exercise[] = []
  for (const t of TENSES) {
    out.push(c(`Który czas? ${t.when}`, opts(t.name), 0))
    out.push(c(`Który czas? „${t.examples[0][0]}”`, opts(t.name), 0, t.examples[0][1]))
  }
  return out
}
