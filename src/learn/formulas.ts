export interface Formula {
  name: string
  /** sam wzór (zapis tekstowy, Unicode) */
  f: string
  /** po ludzku: co to znaczy i kiedy użyć */
  plain: string
  /** krótki przykład */
  ex?: string
}

export interface FormulaGroup {
  id: string
  name: string
  ico: string
  /** jak to ogarnąć / zapamiętać */
  tip?: string
  items: Formula[]
}

/** Najważniejsze wzory do matury podstawowej z matematyki – z wyjaśnieniem i przykładem. */
export const FORMULAS: FormulaGroup[] = [
  {
    id: 'procenty',
    name: 'Procenty',
    ico: '%',
    tip: 'Procent to po prostu setna część: 1% = 0,01. „Z” w zadaniu prawie zawsze znaczy „razy”.',
    items: [
      { name: 'p% z liczby a', f: 'p% · a = (p/100) · a', plain: 'Zamień procent na ułamek i pomnóż.', ex: '15% z 80 = 0,15 · 80 = 12' },
      { name: 'Podwyżka o p%', f: 'a · (1 + p/100)', plain: 'Nowa cena to 100% + p% starej.', ex: '200 zł po podwyżce o 20%: 200 · 1,2 = 240 zł' },
      { name: 'Obniżka o p%', f: 'a · (1 − p/100)', plain: 'Zostaje 100% − p% starej ceny.', ex: '200 zł po obniżce o 20%: 200 · 0,8 = 160 zł' },
      { name: 'Jakim procentem a jest b?', f: '(a / b) · 100%', plain: 'Część dzielisz przez całość i mnożysz przez 100%.', ex: '12 z 48 to 12/48 · 100% = 25%' },
      { name: 'Procent składany', f: 'K = K₀ · (1 + p/100)ⁿ', plain: 'Odsetki co roku doliczane do kapitału. n – liczba okresów.', ex: '1000 zł na 5% przez 2 lata: 1000 · 1,05² = 1102,50 zł' },
      { name: 'Punkty procentowe', f: 'z 20% na 25% = +5 p.p.', plain: 'Różnica dwóch procentów to punkty procentowe, a nie procenty! (wzrost o 5 p.p. to wzrost o 25%)' },
    ],
  },
  {
    id: 'potegi',
    name: 'Potęgi i pierwiastki',
    ico: 'xⁿ',
    tip: 'Przy mnożeniu tych samych podstaw wykładniki DODAJESZ, przy dzieleniu ODEJMUJESZ, przy potędze potęgi MNOŻYSZ.',
    items: [
      { name: 'Mnożenie potęg', f: 'aⁿ · aᵐ = aⁿ⁺ᵐ', plain: 'Ta sama podstawa → dodaj wykładniki.', ex: '2³ · 2⁴ = 2⁷' },
      { name: 'Dzielenie potęg', f: 'aⁿ : aᵐ = aⁿ⁻ᵐ', plain: 'Ta sama podstawa → odejmij wykładniki.', ex: '5⁶ : 5² = 5⁴' },
      { name: 'Potęga potęgi', f: '(aⁿ)ᵐ = aⁿ·ᵐ', plain: 'Wykładniki mnożysz.', ex: '(3²)³ = 3⁶' },
      { name: 'Potęga iloczynu', f: '(a · b)ⁿ = aⁿ · bⁿ', plain: 'Każdy czynnik do potęgi osobno.', ex: '(2x)³ = 8x³' },
      { name: 'Potęga zerowa', f: 'a⁰ = 1 (a ≠ 0)', plain: 'Każda liczba (oprócz zera) do potęgi 0 daje 1.' },
      { name: 'Potęga ujemna', f: 'a⁻ⁿ = 1 / aⁿ', plain: 'Minus w wykładniku = odwróć ułamek.', ex: '2⁻³ = 1/8; (2/3)⁻² = 9/4' },
      { name: 'Potęga ułamkowa', f: 'a^(m/n) = ⁿ√(aᵐ)', plain: 'Mianownik wykładnika to stopień pierwiastka.', ex: '8^(1/3) = ∛8 = 2; 4^(3/2) = 8' },
      { name: 'Pierwiastek iloczynu', f: '√(a·b) = √a · √b', plain: 'Wyciąganie spod pierwiastka: szukaj kwadratu w środku.', ex: '√50 = √(25·2) = 5√2' },
      { name: 'Usuwanie niewymierności', f: 'a / √b = a√b / b', plain: 'Pomnóż licznik i mianownik przez ten pierwiastek.', ex: '6/√3 = 6√3/3 = 2√3' },
    ],
  },
  {
    id: 'logarytmy',
    name: 'Logarytmy',
    ico: 'log',
    tip: 'Logarytm to pytanie: „do jakiej potęgi podnieść podstawę, żeby wyszła ta liczba?”. log₂8 = 3, bo 2³ = 8.',
    items: [
      { name: 'Definicja', f: 'logₐ b = c ⇔ aᶜ = b', plain: 'a > 0, a ≠ 1, b > 0. Szukasz wykładnika.', ex: 'log₃ 81 = 4, bo 3⁴ = 81' },
      { name: 'Logarytm iloczynu', f: 'logₐ(x·y) = logₐ x + logₐ y', plain: 'Mnożenie w środku → dodawanie logarytmów.', ex: 'log₆ 4 + log₆ 9 = log₆ 36 = 2' },
      { name: 'Logarytm ilorazu', f: 'logₐ(x/y) = logₐ x − logₐ y', plain: 'Dzielenie w środku → odejmowanie.', ex: 'log₂ 48 − log₂ 3 = log₂ 16 = 4' },
      { name: 'Logarytm potęgi', f: 'logₐ(xⁿ) = n · logₐ x', plain: 'Wykładnik „schodzi” przed logarytm.', ex: 'log₂ 8⁵ = 5 · 3 = 15' },
      { name: 'Ważne wartości', f: 'logₐ 1 = 0, logₐ a = 1', plain: 'Bo a⁰ = 1 i a¹ = a.' },
      { name: 'Logarytm dziesiętny', f: 'log x = log₁₀ x', plain: 'Gdy nie ma podstawy, to podstawa 10.', ex: 'log 1000 = 3' },
    ],
  },
  {
    id: 'mnozenie',
    name: 'Wzory skróconego mnożenia',
    ico: '(a+b)²',
    tip: '„Kwadrat pierwszego, plus/minus podwojony iloczyn, plus kwadrat drugiego” – powtórz to na głos 3 razy.',
    items: [
      { name: 'Kwadrat sumy', f: '(a + b)² = a² + 2ab + b²', plain: 'Nie zapominaj o środkowym wyrazie 2ab!', ex: '(x + 3)² = x² + 6x + 9' },
      { name: 'Kwadrat różnicy', f: '(a − b)² = a² − 2ab + b²', plain: 'Środkowy wyraz z minusem, ostatni zawsze z plusem.', ex: '(x − 5)² = x² − 10x + 25' },
      { name: 'Różnica kwadratów', f: 'a² − b² = (a − b)(a + b)', plain: 'Najczęściej używany przy rozkładaniu na czynniki.', ex: 'x² − 16 = (x − 4)(x + 4)' },
      { name: 'Sześcian sumy', f: '(a + b)³ = a³ + 3a²b + 3ab² + b³', plain: 'Współczynniki 1, 3, 3, 1.' },
      { name: 'Sześcian różnicy', f: '(a − b)³ = a³ − 3a²b + 3ab² − b³', plain: 'Znaki na przemian: +, −, +, −.' },
    ],
  },
  {
    id: 'bezwzgledna',
    name: 'Wartość bezwzględna',
    ico: '|x|',
    tip: '|x| to odległość liczby od zera na osi – nigdy nie jest ujemna.',
    items: [
      { name: 'Definicja', f: '|x| = x, gdy x ≥ 0;  |x| = −x, gdy x < 0', plain: 'Zdejmuje minus.', ex: '|−7| = 7, |3| = 3' },
      { name: 'Odległość na osi', f: '|a − b|', plain: 'Odległość między liczbami a i b.', ex: '|x − 2| < 3 → x jest bliżej 2 niż o 3 → x ∈ (−1, 5)' },
      { name: 'Nierówność |x| < a', f: '|x| < a ⇔ −a < x < a', plain: '„Mniejsze” → przedział w środku.' },
      { name: 'Nierówność |x| > a', f: '|x| > a ⇔ x < −a lub x > a', plain: '„Większe” → dwa kawałki na zewnątrz.' },
    ],
  },
  {
    id: 'liniowa',
    name: 'Funkcja liniowa',
    ico: '╱',
    tip: 'a mówi, jak stromo (a > 0 rośnie, a < 0 maleje), b mówi, gdzie prosta przecina oś Y.',
    items: [
      { name: 'Wzór', f: 'y = ax + b', plain: 'a – współczynnik kierunkowy, b – miejsce przecięcia z osią Y (punkt (0, b)).' },
      { name: 'Miejsce zerowe', f: 'x₀ = −b / a', plain: 'Gdzie prosta przecina oś X: wstaw y = 0.', ex: 'y = 2x − 6 → x₀ = 3' },
      { name: 'Współczynnik kierunkowy z dwóch punktów', f: 'a = (y₂ − y₁) / (x₂ − x₁)', plain: 'O ile wzrośnie y, gdy x wzrośnie o 1.', ex: 'A(1, 2), B(3, 8): a = 6/2 = 3' },
      { name: 'Proste równoległe', f: 'a₁ = a₂', plain: 'Takie samo nachylenie.' },
      { name: 'Proste prostopadłe', f: 'a₁ · a₂ = −1', plain: 'Odwróć a i zmień znak.', ex: 'prostopadła do y = 2x ma a = −1/2' },
    ],
  },
  {
    id: 'kwadratowa',
    name: 'Funkcja kwadratowa',
    ico: '∪',
    tip: 'Zawsze zacznij od Δ: ujemna – brak miejsc zerowych, zero – jedno, dodatnia – dwa.',
    items: [
      { name: 'Postać ogólna', f: 'y = ax² + bx + c', plain: 'a > 0 – ramiona w górę (∪), a < 0 – w dół (∩).' },
      { name: 'Delta (wyróżnik)', f: 'Δ = b² − 4ac', plain: 'Mówi, ile jest miejsc zerowych.', ex: 'x² − 5x + 6: Δ = 25 − 24 = 1' },
      { name: 'Miejsca zerowe (Δ > 0)', f: 'x₁ = (−b − √Δ) / 2a,  x₂ = (−b + √Δ) / 2a', plain: 'Dwa rozwiązania równania.', ex: 'x² − 5x + 6 = 0 → x = 2 lub x = 3' },
      { name: 'Jedno miejsce zerowe (Δ = 0)', f: 'x₀ = −b / 2a', plain: 'Parabola dotyka osi X w jednym punkcie.' },
      { name: 'Wierzchołek', f: 'p = −b / 2a,  q = −Δ / 4a', plain: 'W(p, q) – najniższy (a > 0) lub najwyższy (a < 0) punkt. Można też: q = f(p).', ex: 'y = x² − 4x + 1: p = 2, q = f(2) = −3' },
      { name: 'Postać kanoniczna', f: 'y = a(x − p)² + q', plain: 'Od razu widać wierzchołek (p, q).' },
      { name: 'Postać iloczynowa', f: 'y = a(x − x₁)(x − x₂)', plain: 'Od razu widać miejsca zerowe.' },
      { name: 'Wzory Viète’a', f: 'x₁ + x₂ = −b/a,  x₁ · x₂ = c/a', plain: 'Suma i iloczyn pierwiastków bez liczenia ich.' },
    ],
  },
  {
    id: 'ciagi',
    name: 'Ciągi',
    ico: 'aₙ',
    tip: 'Arytmetyczny = DODAJESZ stałą r. Geometryczny = MNOŻYSZ przez stałą q.',
    items: [
      { name: 'Arytmetyczny: n-ty wyraz', f: 'aₙ = a₁ + (n − 1) · r', plain: 'Od pierwszego wyrazu dodajesz r (n − 1) razy.', ex: '2, 5, 8, …: a₁₀ = 2 + 9 · 3 = 29' },
      { name: 'Arytmetyczny: suma', f: 'Sₙ = (a₁ + aₙ) / 2 · n', plain: 'Średnia pierwszego i ostatniego razy liczba wyrazów.', ex: '1 + 2 + … + 100 = 101/2 · 100 = 5050' },
      { name: 'Arytmetyczny: środkowy wyraz', f: 'b = (a + c) / 2', plain: 'Środkowy z trzech kolejnych to ich średnia.' },
      { name: 'Geometryczny: n-ty wyraz', f: 'aₙ = a₁ · qⁿ⁻¹', plain: 'Pierwszy wyraz mnożysz przez q (n − 1) razy.', ex: '3, 6, 12, …: a₅ = 3 · 2⁴ = 48' },
      { name: 'Geometryczny: suma', f: 'Sₙ = a₁ · (1 − qⁿ) / (1 − q),  q ≠ 1', plain: 'Gdy q = 1, to Sₙ = n · a₁.' },
      { name: 'Geometryczny: środkowy wyraz', f: 'b² = a · c', plain: 'Kwadrat środkowego = iloczyn sąsiadów.' },
    ],
  },
  {
    id: 'trygonometria',
    name: 'Trygonometria',
    ico: 'sin',
    tip: 'W trójkącie prostokątnym: sin = naprzeciwko / przeciwprostokątna, cos = przy kącie / przeciwprostokątna, tg = naprzeciwko / przy kącie.',
    items: [
      { name: 'Sinus', f: 'sin α = a / c', plain: 'Przyprostokątna naprzeciw kąta przez przeciwprostokątną.' },
      { name: 'Cosinus', f: 'cos α = b / c', plain: 'Przyprostokątna przy kącie przez przeciwprostokątną.' },
      { name: 'Tangens', f: 'tg α = a / b = sin α / cos α', plain: 'Przyprostokątna naprzeciw przez przyprostokątną przy kącie.' },
      { name: 'Jedynka trygonometryczna', f: 'sin²α + cos²α = 1', plain: 'Znając sinus, policzysz cosinus (i odwrotnie).', ex: 'sin α = 3/5 → cos α = 4/5 (kąt ostry)' },
      { name: 'Wartości 30°, 45°, 60°', f: 'sin: 1/2, √2/2, √3/2;  cos: √3/2, √2/2, 1/2;  tg: √3/3, 1, √3', plain: 'Sinus rośnie, cosinus maleje – to te same liczby w odwrotnej kolejności.' },
      { name: 'Kąty dopełniające', f: 'sin(90° − α) = cos α', plain: 'Sinus jednego kąta ostrego = cosinus drugiego.' },
      { name: 'Kąt rozwarty', f: 'sin(180° − α) = sin α,  cos(180° − α) = −cos α', plain: 'Przy kącie rozwartym cosinus i tangens są ujemne.' },
    ],
  },
  {
    id: 'planimetria',
    name: 'Figury płaskie',
    ico: '△',
    tip: 'Pole trójkąta to zawsze „pół podstawy razy wysokość” – to samo co prostokąt, tylko połowa.',
    items: [
      { name: 'Twierdzenie Pitagorasa', f: 'a² + b² = c²', plain: 'W trójkącie prostokątnym; c – najdłuższy bok (przeciwprostokątna).', ex: '3, 4, 5: 9 + 16 = 25' },
      { name: 'Pole trójkąta', f: 'P = ½ · a · h', plain: 'Podstawa razy wysokość opuszczona na nią, przez 2.' },
      { name: 'Pole trójkąta z kątem', f: 'P = ½ · a · b · sin γ', plain: 'Dwa boki i kąt między nimi.' },
      { name: 'Trójkąt równoboczny', f: 'h = a√3 / 2,  P = a²√3 / 4', plain: 'Wystarczy znać bok.', ex: 'a = 4: h = 2√3, P = 4√3' },
      { name: 'Kwadrat', f: 'P = a²,  d = a√2', plain: 'd – przekątna.' },
      { name: 'Prostokąt', f: 'P = a · b', plain: 'Bok razy bok.' },
      { name: 'Równoległobok', f: 'P = a · h', plain: 'Bok razy wysokość opuszczona na ten bok.' },
      { name: 'Romb', f: 'P = (d₁ · d₂) / 2', plain: 'Przekątne razy siebie przez 2.' },
      { name: 'Trapez', f: 'P = (a + b) / 2 · h', plain: 'Średnia podstaw razy wysokość.' },
      { name: 'Koło', f: 'P = πr²,  obwód L = 2πr', plain: 'r – promień.' },
      { name: 'Wycinek koła', f: 'P = (α / 360°) · πr²', plain: 'Taka część koła, jaką część 360° stanowi kąt.' },
      { name: 'Suma kątów', f: 'trójkąt 180°, czworokąt 360°', plain: 'n-kąt: (n − 2) · 180°.' },
      { name: 'Kąt wpisany i środkowy', f: 'kąt wpisany = ½ kąta środkowego', plain: 'Gdy oparte na tym samym łuku.' },
    ],
  },
  {
    id: 'analityczna',
    name: 'Geometria na układzie współrzędnych',
    ico: '⌖',
    items: [
      { name: 'Odległość punktów', f: '|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)', plain: 'To twierdzenie Pitagorasa na kratce.', ex: 'A(1, 1), B(4, 5): √(9 + 16) = 5' },
      { name: 'Środek odcinka', f: 'S = ((x₁ + x₂)/2, (y₁ + y₂)/2)', plain: 'Średnia iksów i średnia igreków.', ex: 'A(2, 4), B(6, 0) → S(4, 2)' },
      { name: 'Okrąg', f: '(x − a)² + (y − b)² = r²', plain: 'S(a, b) – środek, r – promień. Uwaga na znaki!', ex: '(x − 2)² + (y + 1)² = 9 → S(2, −1), r = 3' },
      { name: 'Prosta przez dwa punkty', f: 'a = (y₂ − y₁)/(x₂ − x₁), potem b z podstawienia', plain: 'Licz a, wstaw jeden punkt do y = ax + b i wylicz b.' },
    ],
  },
  {
    id: 'stereometria',
    name: 'Bryły',
    ico: '⬡',
    tip: 'Graniastosłup i walec: V = Pp · H. Ostrosłup i stożek: to samo przez 3.',
    items: [
      { name: 'Prostopadłościan', f: 'V = a · b · c,  przekątna d = √(a² + b² + c²)', plain: 'Trzy krawędzie razy siebie.' },
      { name: 'Sześcian', f: 'V = a³,  P = 6a²,  d = a√3', plain: 'Wszystkie krawędzie równe.' },
      { name: 'Graniastosłup', f: 'V = Pp · H', plain: 'Pole podstawy razy wysokość.' },
      { name: 'Ostrosłup', f: 'V = ⅓ · Pp · H', plain: 'Jak graniastosłup, ale trzy razy mniej.' },
      { name: 'Walec', f: 'V = πr²H,  Pb = 2πrH', plain: 'Pb – pole boczne (zwinięty prostokąt).' },
      { name: 'Stożek', f: 'V = ⅓ πr²H,  Pb = πrl', plain: 'l – tworząca (skos z boku): l² = r² + H².' },
      { name: 'Kula', f: 'V = 4/3 πr³,  P = 4πr²', plain: 'r – promień kuli.' },
    ],
  },
  {
    id: 'prawdopodobienstwo',
    name: 'Kombinatoryka i prawdopodobieństwo',
    ico: '🎲',
    tip: 'Prawdopodobieństwo = ile dobrych / ile wszystkich. Zawsze wychodzi od 0 do 1.',
    items: [
      { name: 'Prawdopodobieństwo klasyczne', f: 'P(A) = |A| / |Ω|', plain: 'Liczba wyników sprzyjających przez liczbę wszystkich.', ex: 'parzysta na kostce: 3/6 = 1/2' },
      { name: 'Zdarzenie przeciwne', f: "P(A') = 1 − P(A)", plain: 'Często łatwiej policzyć „nie”.', ex: 'co najmniej jedna szóstka w 2 rzutach: 1 − 25/36 = 11/36' },
      { name: 'Reguła mnożenia', f: 'n₁ · n₂ · … · nₖ', plain: 'Wybory po kolei – mnożysz liczby możliwości.', ex: '3 bluzki i 4 spodnie: 12 zestawów' },
      { name: 'Silnia (permutacje)', f: 'n! = 1 · 2 · … · n', plain: 'Na ile sposobów ustawić n rzeczy w kolejce.', ex: '4 osoby w kolejce: 4! = 24' },
      { name: 'Symbol Newtona (kombinacje)', f: '(n nad k) = n! / (k! · (n − k)!)', plain: 'Wybór k rzeczy z n, gdy kolejność nie ma znaczenia.', ex: '2 osoby z 5: 5·4/2 = 10' },
      { name: 'Suma zdarzeń', f: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', plain: 'Odejmij część wspólną, bo liczysz ją dwa razy.' },
    ],
  },
  {
    id: 'statystyka',
    name: 'Statystyka',
    ico: '▥',
    items: [
      { name: 'Średnia arytmetyczna', f: 'x̄ = (x₁ + x₂ + … + xₙ) / n', plain: 'Suma przez liczbę danych.', ex: '2, 4, 9: 15/3 = 5' },
      { name: 'Średnia ważona', f: '(w₁x₁ + … + wₙxₙ) / (w₁ + … + wₙ)', plain: 'Każda liczba z wagą (np. ile razy wystąpiła).' },
      { name: 'Mediana', f: 'środkowa wartość po uporządkowaniu', plain: 'Gdy liczb jest parzyście, to średnia dwóch środkowych.', ex: '1, 3, 7, 8 → (3 + 7)/2 = 5' },
      { name: 'Dominanta (moda)', f: 'wartość występująca najczęściej', plain: 'Może być kilka albo żadna.' },
      { name: 'Wariancja i odchylenie', f: 'σ² = ((x₁ − x̄)² + … + (xₙ − x̄)²) / n,  σ = √σ²', plain: 'Jak bardzo dane rozrzucone są wokół średniej.' },
    ],
  },
]

export const FORMULA_COUNT = FORMULAS.reduce((s, g) => s + g.items.length, 0)
