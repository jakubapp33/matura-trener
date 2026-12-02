import { c, type Exercise } from './types'

export interface Epoch {
  id: string
  name: string
  /** lata (w Polsce, gdy się różnią) */
  years: string
  /** hasło-skojarzenie: jedno zdanie do zapamiętania */
  motto: string
  /** o co chodziło – prostymi słowami */
  idea: string
  /** najważniejsze cechy */
  traits: string[]
  /** pojęcia, które trzeba znać */
  terms: [string, string][]
  /** autorzy i dzieła (spoza listy lektur też) */
  authors: string[]
  /** id lektur z sekcji Lektury */
  readings: string[]
  /** jak zapamiętać daty / skojarzyć */
  remember: string
}

/** Epoki literackie w kolejności – w wersji „do zapamiętania”. */
export const EPOCHS: Epoch[] = [
  {
    id: 'antyk',
    name: 'Starożytność (antyk)',
    years: 'ok. VIII w. p.n.e. – V w. n.e.',
    motto: 'Człowiek i los: bogowie rządzą, a człowiek próbuje zrozumieć świat.',
    idea: 'Dwa źródła naszej kultury: Grecja i Rzym (mity, filozofia, teatr) oraz Biblia. Prawie każdy późniejszy motyw ma tu swój początek.',
    traits: [
      'mitologia tłumaczy świat (skąd ogień, miłość, śmierć)',
      'teatr grecki: tragedia, chór, zasada trzech jedności',
      'filozofia: Sokrates, Platon, Arystoteles – pytanie „jak dobrze żyć?”',
      'Biblia: cierpienie (Hiob), przemijanie (Kohelet), koniec świata (Apokalipsa)',
    ],
    terms: [
      ['tragizm', 'każdy wybór bohatera prowadzi do klęski'],
      ['fatum', 'los, przed którym nie da się uciec'],
      ['katharsis', 'oczyszczenie widza przez litość i trwogę'],
      ['hybris', 'pycha wobec bogów'],
      ['carpe diem', 'chwytaj dzień (Horacy)'],
    ],
    authors: ['Homer – „Iliada”, „Odyseja”', 'Sofokles – „Antygona”, „Król Edyp”', 'Horacy – pieśni', 'Biblia'],
    readings: ['hiob', 'kohelet', 'apokalipsa', 'mitologia', 'iliada', 'antygona'],
    remember: 'Antyk = „początek wszystkiego”. Jeśli w wypracowaniu potrzebujesz kontekstu, prawie zawsze znajdziesz go w mitach albo w Biblii.',
  },
  {
    id: 'sredniowiecze',
    name: 'Średniowiecze',
    years: 'V w. – XV w. (w Polsce do ok. 1500 r.)',
    motto: 'Bóg w centrum: życie na ziemi to tylko przygotowanie do nieba.',
    idea: 'Najważniejsze jest zbawienie duszy. Literatura uczy, jak żyć i umierać po chrześcijańsku: pokazuje wzory świętego, rycerza i władcy.',
    traits: [
      'teocentryzm – Bóg jest najważniejszy',
      'wzorce osobowe: rycerz (Roland), święty, władca',
      'motyw śmierci: danse macabre, memento mori',
      'pierwsze polskie teksty: „Bogurodzica”, „Lament świętokrzyski”',
      'większość utworów anonimowa, po łacinie',
    ],
    terms: [
      ['teocentryzm', 'Bóg w centrum świata i myślenia'],
      ['asceza', 'umartwianie ciała dla zbawienia duszy'],
      ['danse macabre', 'taniec śmierci – śmierć zabiera wszystkich równo'],
      ['memento mori', 'pamiętaj o śmierci'],
      ['planctus', 'lament, płacz (np. Matki Bożej)'],
    ],
    authors: ['„Pieśń o Rolandzie”', '„Bogurodzica”', '„Lament świętokrzyski”', '„Rozmowa Mistrza Polikarpa ze Śmiercią”'],
    readings: ['bogurodzica', 'lament', 'polikarp', 'roland'],
    remember: 'Średniowiecze = „ŚREDNIO się żyło, bo myślało się o śmierci”. Śmierć z kosą, rycerz z mieczem, święty z modlitwą.',
  },
  {
    id: 'renesans',
    name: 'Renesans (odrodzenie)',
    years: 'XIV–XVI w. (w Polsce ok. 1500–1600)',
    motto: 'Człowiek w centrum: ciesz się życiem, ale z umiarem.',
    idea: 'Powrót do antyku. Człowiek jest ważny, może być szczęśliwy na ziemi. Kochanowski pisze po polsku i pokazuje, że polszczyzna jest piękna.',
    traits: [
      'antropocentryzm – człowiek w centrum',
      'humanizm: „Człowiekiem jestem i nic, co ludzkie, nie jest mi obce”',
      'filozofie: stoicyzm (spokój mimo nieszczęść) i epikureizm (rozsądna radość)',
      'umiar, harmonia, ład – Bóg jako dobry architekt świata',
      'Szekspir: dramat o władzy, winie i sumieniu',
    ],
    terms: [
      ['humanizm', 'zainteresowanie człowiekiem i jego sprawami'],
      ['stoicyzm', 'zachowaj spokój i godność w nieszczęściu'],
      ['epikureizm', 'ciesz się życiem rozsądnie, unikaj cierpienia'],
      ['tren', 'utwór żałobny po czyjejś śmierci'],
    ],
    authors: ['Jan Kochanowski – „Pieśni”, „Treny”', 'William Szekspir – „Makbet”, „Romeo i Julia”', 'Mikołaj Rej'],
    readings: ['kochanowski', 'makbet'],
    remember: 'Renesans = re-narodziny antyku. Kochanowski najpierw wierzy w ład świata (Pieśni), a po śmierci Urszulki przeżywa kryzys (Treny).',
  },
  {
    id: 'barok',
    name: 'Barok',
    years: 'koniec XVI – połowa XVIII w.',
    motto: 'Świat jest niepewny i przemija – wszystko jest marnością.',
    idea: 'Po spokojnym renesansie przychodzi niepokój: wojny, przemijanie, kontrasty. Sztuka chce zaskakiwać i zachwycać przepychem.',
    traits: [
      'vanitas – marność wszystkiego, co ziemskie',
      'kontrasty: życie i śmierć, ciało i dusza',
      'konceptyzm – zaskakujące porównania i gry słów',
      'sarmatyzm – polska szlachta dumna z obyczajów',
      'klasycyzm francuski (Molier): komedia wyśmiewa wady',
    ],
    terms: [
      ['vanitas', 'marność, przemijanie'],
      ['konceptyzm', 'zaskakujący pomysł, gra słów'],
      ['sarmatyzm', 'styl życia i duma polskiej szlachty'],
      ['komedia charakterów', 'śmieszy przez przesadzoną wadę bohatera'],
    ],
    authors: ['Mikołaj Sęp Szarzyński – sonety', 'Jan Andrzej Morsztyn', 'Jan Chryzostom Pasek – „Pamiętniki”', 'Molier – „Skąpiec”'],
    readings: ['skapiec'],
    remember: 'Barok = „bardzo dużo ozdób i niepokoju”. Skojarz z barokowym kościołem: złoto, przepych, ale w środku czaszka i memento mori.',
  },
  {
    id: 'oswiecenie',
    name: 'Oświecenie',
    years: 'XVIII w. (w Polsce ok. 1740–1822)',
    motto: 'Rozum naprawi świat – trzeba uczyć i krytykować wady.',
    idea: 'Wiara w rozum i naukę. Literatura ma uczyć i bawić. W Polsce: reformy, Konstytucja 3 maja, ale też rozbiory – pisarze krytykują wady szlachty.',
    traits: [
      'racjonalizm – rozum najważniejszy',
      'dydaktyzm: literatura uczy (bajki, satyry)',
      'krytyka wad: pijaństwo, moda na obce, prywata',
      'trzy nurty: klasycyzm, sentymentalizm, rokoko',
      'Konstytucja 3 maja (1791), Komisja Edukacji Narodowej',
    ],
    terms: [
      ['satyra', 'utwór ośmieszający wady ludzi i społeczeństwa'],
      ['bajka', 'krótki utwór z morałem, często o zwierzętach'],
      ['dydaktyzm', 'pouczanie czytelnika'],
      ['racjonalizm', 'wiara w rozum'],
    ],
    authors: ['Ignacy Krasicki – satyry, bajki, „Monachomachia”', 'Julian Ursyn Niemcewicz – „Powrót posła”', 'Wolter, Monteskiusz'],
    readings: ['krasicki'],
    remember: 'Oświecenie = „zapalić światło rozumu”. Krasicki z uśmiechem wytyka wady – jak nauczyciel z ironią.',
  },
  {
    id: 'romantyzm',
    name: 'Romantyzm',
    years: '1822–1863 (od „Ballad i romansów” do powstania styczniowego)',
    motto: 'Czucie i wiara silniej mówi do mnie niż mędrca szkiełko i oko.',
    idea: 'Uczucia ważniejsze od rozumu. Polska jest pod zaborami, więc literatura walczy o wolność i wierzy, że cierpienie narodu ma sens.',
    traits: [
      'uczucie, intuicja i wiara ponad rozum',
      'bohater romantyczny: samotny buntownik, nieszczęśliwie zakochany',
      'ludowość i świat duchów (ballady)',
      'mesjanizm: Polska jak Chrystus narodów',
      'prometeizm: bunt i poświęcenie dla innych (Konrad)',
    ],
    terms: [
      ['mesjanizm', 'cierpienie Polski ma zbawić inne narody'],
      ['prometeizm', 'bunt i poświęcenie dla dobra ludzi'],
      ['bohater bajroniczny', 'samotny buntownik z tajemnicą'],
      ['ballada', 'łączy epikę, lirykę i dramat; często świat ludowy i duchy'],
      ['synkretyzm', 'mieszanie rodzajów literackich'],
    ],
    authors: ['Adam Mickiewicz – „Ballady i romanse”, „Dziady”, „Pan Tadeusz”', 'Juliusz Słowacki – „Kordian”', 'Zygmunt Krasiński', 'Cyprian Norwid'],
    readings: ['ballady', 'dziady3'],
    remember: 'Romantyzm = romans + bunt. Zacznij od daty 1822 (Mickiewicz, „Ballady i romanse”) – łatwo zapamiętać: 18-22, „osiemnaście i dwadzieścia dwa”.',
  },
  {
    id: 'pozytywizm',
    name: 'Pozytywizm',
    years: '1864–1890',
    motto: 'Nie walczymy szablą, tylko pracą: praca organiczna i praca u podstaw.',
    idea: 'Po klęsce powstania styczniowego (1863) – koniec z romantycznymi zrywami. Trzeba budować silne społeczeństwo: uczyć, pracować, leczyć, handlować.',
    traits: [
      'praca organiczna – rozwój całego społeczeństwa, jak jednego organizmu',
      'praca u podstaw – edukacja chłopów i biednych',
      'scjentyzm – wiara w naukę',
      'powieść realistyczna: wiarygodny świat, narrator wszechwiedzący',
      'asymilacja Żydów, emancypacja kobiet',
    ],
    terms: [
      ['praca organiczna', 'wszyscy pracują dla dobra całego społeczeństwa'],
      ['praca u podstaw', 'uczenie i pomoc najbiedniejszym'],
      ['scjentyzm', 'nauka wyjaśni wszystko'],
      ['realizm', 'literatura wiernie pokazuje rzeczywistość'],
      ['utylitaryzm', 'liczy się to, co pożyteczne'],
    ],
    authors: ['Bolesław Prus – „Lalka”', 'Henryk Sienkiewicz – Trylogia („Potop”)', 'Eliza Orzeszkowa – „Nad Niemnem”', 'Fiodor Dostojewski – „Zbrodnia i kara” (realizm rosyjski)'],
    readings: ['lalka', 'potop', 'zbrodnia'],
    remember: 'Pozytywizm = „pozytywnie, praktycznie”. 1864: rok po powstaniu styczniowym. Wokulski = romantyk i pozytywista w jednej osobie.',
  },
  {
    id: 'mloda-polska',
    name: 'Młoda Polska',
    years: '1890–1918',
    motto: 'Koniec wieku – smutek, sztuka dla sztuki i pytanie, kim jest naród.',
    idea: 'Rozczarowanie pozytywizmem. Artyści czują pesymizm (dekadentyzm), szukają piękna i symboli. Wyspiański pyta w „Weselu”, czy Polacy są gotowi do walki.',
    traits: [
      'dekadentyzm – poczucie schyłku, smutek, bezsens',
      'symbolizm – ukryte znaczenia (złoty róg, chochoł)',
      'sztuka dla sztuki, artysta jako wybraniec',
      'chłopomania – zachwyt wsią i chłopami',
      'filozofia: Schopenhauer (pesymizm), Nietzsche (nadczłowiek)',
    ],
    terms: [
      ['dekadentyzm', 'nastrój schyłku i zniechęcenia'],
      ['symbolizm', 'obraz ma ukryte, niejasne znaczenie'],
      ['impresjonizm', 'uchwycenie chwilowego wrażenia'],
      ['chłopomania', 'fascynacja inteligencji wsią'],
    ],
    authors: ['Stanisław Wyspiański – „Wesele”', 'Władysław Reymont – „Chłopi” (Nobel 1924)', 'Kazimierz Przerwa-Tetmajer', 'Stefan Żeromski'],
    readings: ['wesele', 'chlopi'],
    remember: 'Młoda Polska = „młodzi i smutni artyści”. Koniec XIX w. = koniec epoki – stąd nastrój schyłku. Wesele w Bronowicach: inteligencja + chłopi.',
  },
  {
    id: 'dwudziestolecie',
    name: 'Dwudziestolecie międzywojenne',
    years: '1918–1939',
    motto: 'Polska znów wolna – i co teraz? Radość, ale też niepokój.',
    idea: 'Po 123 latach Polska odzyskuje niepodległość. Pisarze pytają, jak urządzić nowe państwo (Żeromski), i bawią się formą (Gombrowicz).',
    traits: [
      'radość z wolności, potem rozczarowanie i problemy społeczne',
      'awangarda – eksperymenty z formą',
      'groteska i absurd (Gombrowicz, Witkacy)',
      'katastrofizm – przeczucie nadchodzącej wojny',
    ],
    terms: [
      ['groteska', 'połączenie śmiesznego i strasznego, świat zdeformowany'],
      ['katastrofizm', 'przeczucie zagłady'],
      ['awangarda', 'nowatorska, eksperymentalna sztuka'],
      ['forma (Gombrowicz)', 'maski i role, które narzucają nam inni'],
    ],
    authors: ['Stefan Żeromski – „Przedwiośnie”', 'Witold Gombrowicz – „Ferdydurke”', 'Bruno Schulz', 'Julian Tuwim, Skamandryci'],
    readings: ['przedwiosnie', 'ferdydurke'],
    remember: '1918–1939 = dwadzieścia lat między wojnami. Szklane domy z „Przedwiośnia” = piękne marzenie o Polsce, którego nie ma.',
  },
  {
    id: 'wojna',
    name: 'Literatura wojny i okupacji',
    years: '1939–1945 (i wspomnienia pisane później)',
    motto: 'Jak zostać człowiekiem w nieludzkim świecie?',
    idea: 'Literatura o wojnie, obozach koncentracyjnych i łagrach. Pokazuje, jak skrajne warunki zmieniają człowieka i jego wartości.',
    traits: [
      'świadectwo – zapis tego, co się naprawdę stało',
      'obóz koncentracyjny (Borowski) i łagier sowiecki (Herling-Grudziński)',
      'człowiek zlagrowany – zniszczony przez system',
      'pokolenie Kolumbów – młodzi poeci walczący w powstaniu',
    ],
    terms: [
      ['człowiek zlagrowany', 'człowiek odarty z zasad przez obóz'],
      ['narracja behawiorystyczna', 'opis zachowań bez komentarza i emocji'],
      ['łagier', 'sowiecki obóz pracy przymusowej'],
      ['reportaż', 'tekst o prawdziwych wydarzeniach i ludziach'],
    ],
    authors: ['Tadeusz Borowski – opowiadania', 'Gustaw Herling-Grudziński – „Inny świat”', 'Hanna Krall – „Zdążyć przed Panem Bogiem”', 'Krzysztof Kamil Baczyński'],
    readings: ['borowski', 'inny-swiat', 'krall'],
    remember: 'Borowski = Niemcy (Auschwitz), Herling = Sowieci (łagier). Oba pokazują: system odbiera człowieczeństwo.',
  },
  {
    id: 'wspolczesnosc',
    name: 'Literatura powojenna i współczesna',
    years: 'po 1945 r. do dziś',
    motto: 'Wolność, władza, sens życia – pytania o człowieka po katastrofie.',
    idea: 'Pisarze pytają o sens życia po wojnie (egzystencjalizm), ostrzegają przed totalitaryzmem (Orwell), śmieją się z kryzysu wartości (Mrożek) i opisują świat w reportażach.',
    traits: [
      'egzystencjalizm – człowiek sam nadaje sens życiu (Camus)',
      'antyutopia – ostrzeżenie przed totalitarnym państwem',
      'groteska i absurd w dramacie (Mrożek)',
      'reportaż (Kapuściński) i proza o codzienności',
    ],
    terms: [
      ['egzystencjalizm', 'życie samo w sobie nie ma sensu – nadajemy mu go czynami'],
      ['parabola', 'opowieść z ukrytym, uniwersalnym przesłaniem'],
      ['antyutopia (dystopia)', 'koszmarna wizja przyszłości'],
      ['totalitaryzm', 'państwo kontroluje całe życie ludzi'],
    ],
    authors: ['Albert Camus – „Dżuma”', 'George Orwell – „Rok 1984”', 'Sławomir Mrożek – „Tango”', 'Ryszard Kapuściński – „Podróże z Herodotem”', 'Wisława Szymborska, Czesław Miłosz, Zbigniew Herbert'],
    readings: ['dzuma', 'rok1984', 'tango', 'gora-edek', 'miejsce', 'andrews', 'herodot'],
    remember: 'Camus i Orwell = ostrzeżenia (zło, totalitaryzm). Mrożek = śmiech z kryzysu: gdy wszystko wolno, władzę bierze prostak Edek.',
  },
]

export const EPOCH_BY_ID = new Map(EPOCHS.map((e) => [e.id, e]))

/** Do której epoki należy lektura (id lektury → epoka). */
export const EPOCH_OF_READING = new Map(EPOCHS.flatMap((e) => e.readings.map((r) => [r, e] as const)))

/** Quiz: hasła, pojęcia i kolejność epok. */
export function epochQuiz(): Exercise[] {
  const names = EPOCHS.map((e) => e.name)
  const pick3 = (right: string) => {
    const others = names.filter((n) => n !== right).sort(() => Math.random() - 0.5).slice(0, 3)
    return [right, ...others]
  }
  const out: Exercise[] = []
  for (const e of EPOCHS) {
    out.push(c(`Której epoki to hasło: „${e.motto}”`, pick3(e.name), 0))
    for (const [t] of e.terms.slice(0, 2)) out.push(c(`Z którą epoką kojarzy się pojęcie „${t}”?`, pick3(e.name), 0))
  }
  for (let i = 0; i < EPOCHS.length - 1; i++) {
    const a = EPOCHS[i]
    const b = EPOCHS[i + 1]
    out.push(c(`Co było wcześniej?`, [a.name, b.name], 0, `${a.name}: ${a.years}; ${b.name}: ${b.years}`))
  }
  return out
}
