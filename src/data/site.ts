// All page text lives here, once per language. Components hold no wording: they ask for the copy of the page
// they are drawn on with copyFor(Astro.url).

/** The product name. Every use on the page, in the title and in the description comes from this constant. */
export const PRODUCT = 'Neritic AI';

export const COMPANY = 'Global Storm';

/** The company's registered name, used in the structured data only. */
export const COMPANY_LEGAL = 'Global Storm sp. z o.o.';

/** Google Analytics 4 measurement ID. Empty string = no consent bar, no cookies and no request to Google. */
export const GA4_ID = 'G-QM0QKRR694';

type IconName = 'cable' | 'audio-waveform' | 'compass';

const en = {
  lang: 'en',
  locale: 'en_GB',
  url: 'https://neritic.ai/',
  // This language's home page: in-page links are written from it ("/#what", "/pl/#what").
  home: '/',
  /** One value for every demo button on the page. The form is on the company site, so the buttons say so. */
  demoUrl: 'https://globalstorm.cloud/company/?topic=neritic#contact',
  demoHost: 'globalstorm.cloud',
  // shortcut: stand-ins built from the hero text below; replace if a dedicated title and description are supplied.
  title: `${PRODUCT} · Make sense of your machine noise.`,
  description: `Make sense of your machine noise. ${PRODUCT} learns what normal looks like for each of your machines, so you hear early when one starts to drift.`,
  skip: 'Skip to content',

  // Share image for link previews (metadata only; the page does not show it). File: public/og-image.png.
  // The ?v= number is the cache-bust: change it, or publish the new file under a new name, when the image changes.
  share: {
    image: '/og-image.png?v=1',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: 'Neritic AI, by Global Storm. Three machine signals run steady, then one changes at a marked point.',
  },

  header: {
    by: `by ${COMPANY}`,
    home: 'home',
    demo: 'Book a 30-minute demo',
    navLabel: 'Sections',
    // The link to the same page in the other language.
    lang: { code: 'PL', name: 'Polski', hreflang: 'pl', href: '/pl/' },
    // The button that opens the same links where the row does not fit (tablets, small laptops).
    menu: 'Menu',
    // In page order: the page script marks the current section by walking this list.
    links: [
      { label: 'What it does', id: 'what' },
      { label: 'How it starts', id: 'start' },
      { label: 'Who it is for', id: 'who' },
      { label: 'Contact', id: 'contact' },
    ],
    // Last item in the menu: leaves this page for the company site.
    company: { label: COMPANY, url: 'https://globalstorm.cloud/', host: 'globalstorm.cloud' },
  },

  hero: {
    h1: 'Make sense of your machine noise.',
    lead: `Your machines already show when something’s changing. ${PRODUCT} helps you see it.`,
    demo: 'Book a 30-minute demo',
  },

  // The film, right after the hero. English voice on both pages; the Polish strings say so.
  film: {
    idx: 'Film',
    length: '78 s',
    title: `${PRODUCT} in 78 seconds.`,
    desc: `What ${PRODUCT} does, and how it starts. With sound and captions.`,
    caption: '78 seconds · with sound · English captions in the picture',
    playLabel: `Play the ${PRODUCT} film`,
    fallback: 'Your browser cannot play this video.',
    fallbackLink: 'Download the film (MP4, 11 MB)',
    transcript: 'Read the transcript',
    demo: 'Book a 30-minute demo',
  },

  illustration: {
    tag: 'Illustration',
    caption: 'what changed, which machine, since when',
    alt: 'Illustration: four machine signals run steady, then one changes at a marked point.',
    stepAlt:
      'Illustration: four machine signals. A stretch of normal running is marked, then one signal changes at a marked point.',
  },

  does: {
    label: 'What it does',
    items: [
      'It learns what normal looks like for each of your machines, from their own data.',
      'Nothing to build or train for each machine. We set it up with you in one remote session.',
      'When one starts to drift, you hear from us early, so you can plan the maintenance.',
      'No tags, no labels. It doesn’t need to know what your machine is, only to see its data.',
    ],
    // Under the cards: what a finding says, and what the product does not claim. No method, number or result.
    tells: {
      label: 'It tells you',
      items: [
        'What changed, since when, and which machine to look at first.',
        'A change in how a machine is used, kept apart from a fault.',
        'A stuck or silent sensor, as a data problem.',
        'A fault you have confirmed, when its pattern starts to form again.',
      ],
    },
    not: {
      label: 'It does not',
      items: ['Give a failure date.', 'Invent a cause.', 'Decide for your team.'],
    },
  },

  // Proof: only that the product is working on the vessel and which inputs it uses. No result, number or method.
  proof: {
    heading: `${PRODUCT} is working on STS Kapitan Głowacki.`,
    line: 'It monitors the vessel using CAN data, vibration and NMEA.',
    // The link between the two products: the device on board runs HurricaneOS. Text, then the link label.
    device: { text: 'The edge device on board runs', link: 'HurricaneOS', url: 'https://globalstorm.cloud/platform/' },
    inputs: [
      { label: 'CAN data', icon: 'cable' as IconName },
      { label: 'Vibration', icon: 'audio-waveform' as IconName },
      { label: 'NMEA', icon: 'compass' as IconName },
    ],
    photo: { src: '/img/sts-kapitan-glowacki.webp', width: 900, height: 1050, alt: 'STS Kapitan Głowacki under sail' },
    caption: 'STS Kapitan Głowacki',
  },

  starts: {
    label: 'How it starts',
    tags: { what: 'what changed', which: 'which machine', since: 'since when' },
    items: [
      {
        label: 'Connect a machine',
        text: 'Point it at your machine’s data. Any sources work, as long as they share one clock. No data yet? We send a sensor and a small edge device running HurricaneOS.',
      },
      { label: 'Show it normal', text: 'Tell it when the machine was running well.' },
      {
        label: 'Get answers',
        text: `When a machine starts to behave differently, we check what ${PRODUCT} flagged and write to you in plain words: what changed, which machine needs attention first, and since when.`,
      },
    ],
  },

  // Who it is for: the three kinds of buyer, each in one or two plain sentences. No offer, price or term.
  who: {
    label: 'Who it is for',
    items: [
      {
        name: 'Factories',
        text: 'You run machines, an unplanned stop is expensive, and there is no vibration specialist in the house.',
      },
      {
        name: 'Machine and component builders',
        text: 'Your customers ask for monitoring, and building it yourself is slow. Start on your own machine or test bench.',
      },
      {
        name: 'Resellers and integrators',
        text: 'You want monitoring to offer with the hardware you already sell.',
      },
    ],
  },

  contact: {
    label: 'Contact',
    heading: 'Curious how it would work on your machines? Ask us.',
    demo: 'Book a 30-minute demo',
    // Under the button: where it leads.
    demoNote: 'The form is on globalstorm.cloud.',
    hello: 'Say hello:',
    email: 'contact@globalstorm.cloud',
  },

  footer: {
    by: `by ${COMPANY}`,
    byUrl: 'https://globalstorm.cloud/',
    company: 'Global Storm sp. z o.o., Warsaw, Poland',
    registryLabel: 'globalstorm.cloud/company/#registry',
    registryUrl: 'https://globalstorm.cloud/company/#registry',
    privacyLabel: 'Privacy',
    privacyUrl: 'https://globalstorm.cloud/legal/',
  },

  // Visitor statistics: asked once, loaded only after "Allow". Shown only when GA4_ID is set.
  consent: {
    label: 'Consent to visitor statistics',
    text: 'May we count visits with Google Analytics? If you decline, nothing is loaded and the site works the same.',
    link: 'Privacy policy',
    no: 'Decline',
    yes: 'Allow',
    settings: 'Cookie settings',
  },

  // Placeholder: one slot whose wording is not approved. It is drawn ONLY by a draft build
  // (NERITIC_DRAFT=1), as a visibly marked empty slot with no claim text, and never reaches the normal build output.
  placeholders: {
    tag: 'Placeholder',
    proof: 'Proof line, wording to come',
  },

  notFound: {
    title: 'Page not found',
    body: 'That page does not exist.',
    home: 'Go to the home page',
  },
};

export type Copy = typeof en;

const pl: Copy = {
  lang: 'pl',
  locale: 'pl_PL',
  url: 'https://neritic.ai/pl/',
  home: '/pl/',
  demoUrl: 'https://globalstorm.cloud/pl/company/?topic=neritic#contact',
  demoHost: 'globalstorm.cloud',
  title: `${PRODUCT} · Znajdź sens w szumie swoich maszyn.`,
  description: `Znajdź sens w szumie swoich maszyn. ${PRODUCT} uczy się, jak wygląda normalna praca każdej z Twoich maszyn, dzięki czemu wcześnie dowiesz się, że któraś zaczyna od niej odbiegać.`,
  skip: 'Przejdź do treści',

  share: {
    image: '/og-image.png?v=1',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: 'Neritic AI, by Global Storm. Trzy sygnały maszyn biegną równo, po czym jeden zmienia się w zaznaczonym punkcie.',
  },

  header: {
    by: `by ${COMPANY}`,
    home: 'strona główna',
    demo: 'Umów 30-minutowe demo',
    navLabel: 'Sekcje',
    lang: { code: 'EN', name: 'English', hreflang: 'en', href: '/' },
    menu: 'Menu',
    links: [
      { label: 'Co robi', id: 'what' },
      { label: 'Jak zacząć', id: 'start' },
      { label: 'Dla kogo', id: 'who' },
      { label: 'Kontakt', id: 'contact' },
    ],
    company: { label: COMPANY, url: 'https://globalstorm.cloud/pl/', host: 'globalstorm.cloud' },
  },

  hero: {
    h1: 'Znajdź sens w szumie swoich maszyn.',
    lead: `Twoje maszyny już pokazują, że coś się zmienia. ${PRODUCT} pomaga Ci to zobaczyć.`,
    demo: 'Umów 30-minutowe demo',
  },

  film: {
    idx: 'Film',
    length: '78 s',
    title: `${PRODUCT} w 78 sekund.`,
    desc: `Co robi ${PRODUCT} i jak zacząć. Z dźwiękiem i napisami.`,
    caption: '78 sekund · z dźwiękiem · film po angielsku, angielskie napisy w obrazie',
    playLabel: `Odtwórz film o ${PRODUCT}`,
    fallback: 'Twoja przeglądarka nie odtwarza tego wideo.',
    fallbackLink: 'Pobierz film (MP4, 11 MB)',
    transcript: 'Przeczytaj transkrypcję (po angielsku)',
    demo: 'Umów 30-minutowe demo',
  },

  illustration: {
    tag: 'Ilustracja',
    caption: 'co się zmieniło, która maszyna, od kiedy',
    alt: 'Ilustracja: cztery sygnały maszyn biegną równo, po czym jeden zmienia się w zaznaczonym punkcie.',
    stepAlt:
      'Ilustracja: cztery sygnały maszyn. Zaznaczono odcinek normalnej pracy, po czym jeden sygnał zmienia się w zaznaczonym punkcie.',
  },

  does: {
    label: 'Co robi',
    items: [
      'Uczy się, jak wygląda normalna praca każdej z Twoich maszyn, na podstawie ich własnych danych.',
      'Nie trzeba niczego budować ani trenować osobno dla każdej maszyny. Konfigurujemy wszystko razem z Tobą podczas jednej zdalnej sesji.',
      'Gdy któraś zaczyna odbiegać od normy, wcześnie dajemy Ci znać, żeby można było zaplanować prace serwisowe.',
      'Bez tagów i bez etykiet. Nie musi wiedzieć, czym jest Twoja maszyna. Wystarczy, że widzi jej dane.',
    ],
    tells: {
      label: 'Pokazuje Ci',
      items: [
        'Co się zmieniło, od kiedy i której maszynie przyjrzeć się w pierwszej kolejności.',
        'Zmianę w sposobie użytkowania maszyny, odróżnioną od usterki.',
        'Czujnik, który się zawiesił lub zamilkł, jako problem z danymi.',
        'Potwierdzoną przez Ciebie usterkę, gdy jej wzorzec zaczyna pojawiać się ponownie.',
      ],
    },
    not: {
      label: 'Czego nie robi',
      items: ['Nie podaje daty awarii.', 'Nie wymyśla przyczyny.', 'Nie decyduje za Twój zespół.'],
    },
  },

  // The same two statements about the vessel as in English, and nothing more.
  proof: {
    heading: `${PRODUCT} pracuje na STS Kapitan Głowacki.`,
    line: 'Monitoruje jednostkę z wykorzystaniem danych CAN, drgań i NMEA.',
    device: { text: 'Urządzenie na pokładzie działa pod kontrolą', link: 'HurricaneOS', url: 'https://globalstorm.cloud/pl/platform/' },
    inputs: [
      { label: 'Dane CAN', icon: 'cable' },
      { label: 'Drgania', icon: 'audio-waveform' },
      { label: 'NMEA', icon: 'compass' },
    ],
    photo: { src: '/img/sts-kapitan-glowacki.webp', width: 900, height: 1050, alt: 'STS Kapitan Głowacki pod żaglami' },
    caption: 'STS Kapitan Głowacki',
  },

  starts: {
    label: 'Jak zacząć',
    tags: { what: 'co się zmieniło', which: 'która maszyna', since: 'od kiedy' },
    items: [
      {
        label: 'Podłącz maszynę',
        text: 'Wskaż dane swojej maszyny. Sprawdzą się dowolne źródła, o ile mają wspólny zegar. Nie masz jeszcze danych? Wyślemy czujnik i małe urządzenie brzegowe z HurricaneOS.',
      },
      { label: 'Pokaż normę', text: 'Powiedz, kiedy maszyna pracowała prawidłowo.' },
      {
        label: 'Otrzymuj odpowiedzi',
        text: `Gdy maszyna zaczyna zachowywać się inaczej, sprawdzamy, co zasygnalizował ${PRODUCT}, i piszemy do Ciebie prostym językiem: co się zmieniło, która maszyna wymaga uwagi w pierwszej kolejności i od kiedy.`,
      },
    ],
  },

  who: {
    label: 'Dla kogo',
    items: [
      {
        name: 'Zakłady produkcyjne',
        text: 'Masz maszyny, nieplanowany postój jest drogi, a na miejscu nie ma specjalisty od drgań.',
      },
      {
        name: 'Producenci maszyn i komponentów',
        text: 'Twoi klienci pytają o monitoring, a budowanie go samodzielnie trwa długo. Zacznij od własnej maszyny lub stanowiska testowego.',
      },
      {
        name: 'Resellerzy i integratorzy',
        text: 'Chcesz oferować monitoring razem ze sprzętem, który już sprzedajesz.',
      },
    ],
  },

  contact: {
    label: 'Kontakt',
    heading: 'Ciekawi Cię, jak to zadziała na Twoich maszynach? Zapytaj nas.',
    demo: 'Umów 30-minutowe demo',
    demoNote: 'Formularz jest na globalstorm.cloud.',
    hello: 'Napisz do nas:',
    email: 'contact@globalstorm.cloud',
  },

  footer: {
    by: `by ${COMPANY}`,
    byUrl: 'https://globalstorm.cloud/pl/',
    company: 'Global Storm sp. z o.o., Warszawa, Polska',
    registryLabel: 'globalstorm.cloud/pl/company/#registry',
    registryUrl: 'https://globalstorm.cloud/pl/company/#registry',
    privacyLabel: 'Prywatność',
    privacyUrl: 'https://globalstorm.cloud/pl/legal/',
  },

  consent: {
    label: 'Zgoda na statystyki odwiedzin',
    text: 'Czy możemy liczyć odwiedziny za pomocą Google Analytics? Jeśli odmówisz, nic nie zostanie załadowane, a strona działa tak samo.',
    link: 'Polityka prywatności',
    no: 'Nie zgadzam się',
    yes: 'Zgadzam się',
    settings: 'Ustawienia cookies',
  },

  placeholders: {
    tag: 'Placeholder',
    proof: 'Zdanie o dowodach, treść do ustalenia',
  },

  notFound: {
    title: 'Nie znaleziono strony',
    body: 'Taka strona nie istnieje.',
    home: 'Przejdź na stronę główną',
  },
};

/** Polish typography: a one-letter word does not end a line, so the space after it does not break. */
function tie<T>(v: T): T {
  if (typeof v === 'string') return (/^(https?:|\/|[^ ]+@)/.test(v) ? v : v.replace(/(^| )([aiouwzAIOUWZ]) /g, '$1$2\u00a0')) as T;
  if (Array.isArray(v)) return v.map(tie) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tie(x)])) as T;
  return v;
}

export const copy = { en, pl: tie(pl) };
export type Lang = keyof typeof copy;

/** The copy for the page at this address: Polish under /pl/, English everywhere else. */
export function copyFor(url: URL): Copy {
  return /^\/pl(\/|$)/.test(url.pathname) ? copy.pl : copy.en;
}
