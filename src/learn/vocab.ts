/** Słówka angielskie według tematów z matury (podstawa). [angielski, polski] */
export interface VocabTopic {
  id: string
  name: string
  ico: string
  words: [string, string][]
}

export const VOCAB: VocabTopic[] = [
  {
    id: 'czlowiek',
    name: 'Człowiek',
    ico: '🧑',
    words: [
      ['reliable', 'godny zaufania'], ['generous', 'hojny'], ['selfish', 'samolubny'], ['shy', 'nieśmiały'], ['hard-working', 'pracowity'],
      ['curly hair', 'kręcone włosy'], ['in his twenties', 'po dwudziestce'], ['to look like', 'wyglądać jak (z wyglądu)'], ['to be keen on', 'być zapalonym do'],
      ['proud', 'dumny'], ['upset', 'zmartwiony, zdenerwowany'], ['confident', 'pewny siebie'],
    ],
  },
  {
    id: 'dom',
    name: 'Miejsce zamieszkania',
    ico: '🏠',
    words: [
      ['block of flats', 'blok mieszkalny'], ['detached house', 'dom wolnostojący'], ['to rent', 'wynajmować'], ['landlord', 'właściciel (wynajmujący)'],
      ['neighbourhood', 'okolica, sąsiedztwo'], ['suburbs', 'przedmieścia'], ['to move house', 'przeprowadzić się'], ['spacious', 'przestronny'],
      ['to do the washing-up', 'zmywać naczynia'], ['to tidy up', 'sprzątać'], ['rent', 'czynsz'], ['cosy', 'przytulny'],
    ],
  },
  {
    id: 'edukacja',
    name: 'Edukacja',
    ico: '🎓',
    words: [
      ['to pass an exam', 'zdać egzamin'], ['to fail an exam', 'oblać egzamin'], ['to take an exam', 'podchodzić do egzaminu'], ['to revise', 'powtarzać materiał'],
      ['to cheat', 'ściągać'], ['marks / grades', 'oceny'], ['secondary school', 'szkoła średnia'], ['compulsory', 'obowiązkowy'],
      ['to learn by heart', 'uczyć się na pamięć'], ['to make progress', 'robić postępy'], ['timetable', 'plan lekcji'], ['to graduate', 'ukończyć szkołę'],
    ],
  },
  {
    id: 'praca',
    name: 'Praca',
    ico: '💼',
    words: [
      ['to apply for a job', 'ubiegać się o pracę'], ['job interview', 'rozmowa kwalifikacyjna'], ['salary', 'pensja'], ['employer', 'pracodawca'],
      ['employee', 'pracownik'], ['to be fired', 'zostać zwolnionym'], ['part-time job', 'praca na część etatu'], ['experience', 'doświadczenie'],
      ['to earn', 'zarabiać'], ['colleague', 'kolega z pracy'], ['to retire', 'przejść na emeryturę'], ['unemployed', 'bezrobotny'],
    ],
  },
  {
    id: 'zycie',
    name: 'Życie prywatne',
    ico: '❤️',
    words: [
      ['to get on well with', 'dogadywać się z'], ['to fall out with', 'pokłócić się z'], ['to get married', 'wziąć ślub'], ['relatives', 'krewni'],
      ['to break up', 'zerwać (związek)'], ['to celebrate', 'świętować'], ['to spend time', 'spędzać czas'], ['to hang out', 'spędzać czas (luźno)'],
      ['to bring up', 'wychowywać'], ['to rely on', 'polegać na'], ['engaged', 'zaręczony'], ['to apologise', 'przepraszać'],
    ],
  },
  {
    id: 'jedzenie',
    name: 'Żywienie',
    ico: '🍲',
    words: [
      ['to be on a diet', 'być na diecie'], ['healthy diet', 'zdrowa dieta'], ['dairy products', 'nabiał'], ['to fry', 'smażyć'],
      ['to boil', 'gotować (we wrzątku)'], ['to bake', 'piec'], ['tasty', 'smaczny'], ['spicy', 'ostry, pikantny'],
      ['to order', 'zamawiać'], ['the bill', 'rachunek'], ['vegetarian', 'wegetarianin'], ['ingredients', 'składniki'],
    ],
  },
  {
    id: 'zakupy',
    name: 'Zakupy i usługi',
    ico: '🛒',
    words: [
      ['to try on', 'przymierzyć'], ['receipt', 'paragon'], ['refund', 'zwrot pieniędzy'], ['to complain', 'reklamować, narzekać'],
      ['on sale', 'na wyprzedaży'], ['discount', 'zniżka'], ['to pay by card', 'płacić kartą'], ['in cash', 'gotówką'],
      ['to fit', 'pasować (rozmiarem)'], ['to suit', 'pasować (wyglądem)'], ['to afford', 'pozwolić sobie (finansowo)'], ['faulty', 'wadliwy'],
    ],
  },
  {
    id: 'podroze',
    name: 'Podróżowanie',
    ico: '✈️',
    words: [
      ['to book', 'rezerwować'], ['accommodation', 'zakwaterowanie'], ['luggage', 'bagaż'], ['to check in', 'zameldować się, odprawić się'],
      ['delay', 'opóźnienie'], ['to miss the train', 'spóźnić się na pociąg'], ['return ticket', 'bilet w obie strony'], ['sightseeing', 'zwiedzanie'],
      ['abroad', 'za granicą'], ['journey', 'podróż'], ['to set off', 'wyruszyć'], ['passport', 'paszport'],
    ],
  },
  {
    id: 'kultura',
    name: 'Kultura',
    ico: '🎭',
    words: [
      ['exhibition', 'wystawa'], ['performance', 'występ, przedstawienie'], ['audience', 'publiczność'], ['to be released', 'zostać wydanym (film, płyta)'],
      ['review', 'recenzja'], ['plot', 'fabuła'], ['novel', 'powieść'], ['painting', 'obraz'],
      ['to perform', 'występować'], ['episode', 'odcinek'], ['to be set in', 'dziać się w (akcja)'], ['main character', 'główny bohater'],
    ],
  },
  {
    id: 'sport',
    name: 'Sport',
    ico: '⚽',
    words: [
      ['to win', 'wygrać'], ['to beat sb', 'pokonać kogoś'], ['to lose', 'przegrać'], ['to score a goal', 'strzelić gola'],
      ['competition', 'zawody, konkurs'], ['coach', 'trener'], ['to take up a sport', 'zacząć uprawiać sport'], ['to keep fit', 'utrzymywać formę'],
      ['injury', 'kontuzja'], ['referee', 'sędzia'], ['to work out', 'ćwiczyć'], ['draw', 'remis'],
    ],
  },
  {
    id: 'zdrowie',
    name: 'Zdrowie',
    ico: '🩺',
    words: [
      ['to catch a cold', 'przeziębić się'], ['headache', 'ból głowy'], ['sore throat', 'ból gardła'], ['to get better', 'wyzdrowieć'],
      ['prescription', 'recepta'], ['to make an appointment', 'umówić się na wizytę'], ['to recover', 'dojść do siebie'], ['to sprain an ankle', 'skręcić kostkę'],
      ['addicted', 'uzależniony'], ['to give up smoking', 'rzucić palenie'], ['symptoms', 'objawy'], ['painkiller', 'środek przeciwbólowy'],
    ],
  },
  {
    id: 'technika',
    name: 'Nauka i technika',
    ico: '💻',
    words: [
      ['to download', 'pobierać'], ['to install', 'instalować'], ['device', 'urządzenie'], ['to charge', 'ładować'],
      ['invention', 'wynalazek'], ['to discover', 'odkryć'], ['research', 'badania'], ['to log in', 'zalogować się'],
      ['password', 'hasło'], ['to break down', 'zepsuć się'], ['reliable', 'niezawodny'], ['to turn off', 'wyłączyć'],
    ],
  },
  {
    id: 'przyroda',
    name: 'Świat przyrody',
    ico: '🌍',
    words: [
      ['pollution', 'zanieczyszczenie'], ['environment', 'środowisko'], ['to recycle', 'przetwarzać, segregować'], ['endangered species', 'zagrożony gatunek'],
      ['global warming', 'globalne ocieplenie'], ['flood', 'powódź'], ['drought', 'susza'], ['to waste', 'marnować'],
      ['renewable energy', 'energia odnawialna'], ['weather forecast', 'prognoza pogody'], ['rubbish', 'śmieci'], ['to protect', 'chronić'],
    ],
  },
  {
    id: 'panstwo',
    name: 'Państwo i społeczeństwo',
    ico: '🏛️',
    words: [
      ['government', 'rząd'], ['election', 'wybory'], ['to vote', 'głosować'], ['law', 'prawo'],
      ['crime', 'przestępstwo'], ['to steal', 'ukraść'], ['to arrest', 'aresztować'], ['charity', 'organizacja charytatywna'],
      ['volunteer', 'wolontariusz'], ['poverty', 'ubóstwo'], ['to protest', 'protestować'], ['citizen', 'obywatel'],
    ],
  },
]

export const VOCAB_COUNT = VOCAB.reduce((s, t) => s + t.words.length, 0)
