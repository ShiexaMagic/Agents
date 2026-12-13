import media from './media.generated.json';
// All site content, taken from content/instagram-overview.md
// (the Claude Doc "MGI (@mgi.production) – Instagram posts overview", 13 Dec 2026).
// Every project links to its source Instagram posts.

export const locales = ['ka', 'en'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

type T = Record<Locale, string>;

export const links = {
  instagram: 'https://www.instagram.com/mgi.production/',
  facebook: 'https://www.facebook.com/MGIadvertising',
  youtube: 'https://youtube.com/@MGIadvertising',
  // The profile shows no email or phone; enquiries go by Instagram DM for now.
  dm: 'https://ig.me/m/mgi.production',
};

export const ui = {
  ka: {
    nav: { home: 'მთავარი', work: 'ნამუშევრები', about: 'ჩვენ შესახებ', contact: 'კონტაქტი' },
    skip: 'კონტენტზე გადასვლა',
    menu: 'მენიუ',
    close: 'დახურვა',
    langName: 'English',
    heroKicker: 'სრული ვიდეო წარმოება',
    heroTop: 'დროა,',
    heroRest: 'გავაცოცხლოთ თქვენი ისტორია',
    heroLead: 'სრული ვიდეო წარმოება — რეკლამიდან პირდაპირ ეთერამდე. ხარისხი, სისწრაფე და სრული კონტროლი პროცესზე.',
    location: 'თბილისი, საქართველო',
    ctaWrite: 'მოგვწერეთ',
    ctaWork: 'ნახეთ ნამუშევრები',
    marquee: ['სტრიმინგი', 'გადაღება', 'ტრანსლაცია', 'ყოველი მომენტი — იდეალურად აღბეჭდილი'],
    approach: 'ჩვენი მიდგომა',
    statement: ['ხარისხი,', 'სისწრაფე', 'და სრული კონტროლი', 'პროცესზე.'],
    statementText:
      'ერთი გუნდი ფარავს ყველაფერს: რეჟისურას, გადაღებას, განათებას, მაკიაჟს, მონტაჟსა და პროდიუსირებას. თქვენ ერთ პარტნიორთან საუბრობთ — იდეიდან საბოლოო მონტაჟამდე.',
    stats: { projects: 'პროექტი საიტზე', clients: 'კლიენტი და პარტნიორი', since: 'წლიდან', posts: 'პოსტი Instagram-ზე' },
    services: 'სერვისები',
    servicesLead: 'რასაც ვაკეთებთ — ერთ ჭერქვეშ.',
    selectedWork: 'რჩეული ნამუშევრები',
    allWork: 'ყველა ნამუშევარი',
    liveKicker: 'MGI LIVE',
    liveTitle: 'პროფესიონალური პირდაპირი ეთერი',
    liveLine: 'სტრიმინგი • გადაღება • ტრანსლაცია',
    liveText:
      'მრავალკამერიანი ტრანსლაცია ბრძოლების საღამოებიდან, ფესტივალებიდან და გამოსაშვები ცერემონიებიდან. ყოველი მომენტი — იდეალურად აღბეჭდილი.',
    liveCta: 'პირდაპირი ეთერები',
    clients: 'კლიენტები და პარტნიორები',
    clientsLead: 'ბრენდები, ფესტივალები, უნივერსიტეტები და სპორტული ლიგები, რომლებთანაც ვიმუშავეთ.',
    ctaKicker: 'შემდეგი კადრი — თქვენი',
    ctaTitle: 'გაქვთ იდეა?',
    ctaText: 'მოგვწერეთ Instagram-ზე და ერთად ვაქციოთ ის ვიდეოდ.',
    workTitle: 'ნამუშევრები',
    workLead: 'რეკლამები, ღონისძიებები, პირდაპირი ეთერები და ბექსთეიჯი — 2021 წლიდან დღემდე.',
    filterLabel: 'კატეგორიის მიხედვით',
    projectsCount: 'პროექტი',
    all: 'ყველა',
    client: 'კლიენტი',
    year: 'წელი',
    date: 'თარიღი',
    category: 'კატეგორია',
    production: 'პროდაქშენი',
    reels: 'რილი',
    reel: 'რილი',
    play: 'ნახვა',
    watchOnInstagram: 'ნახეთ Instagram-ზე',
    backToWork: 'ყველა ნამუშევარი',
    nextProject: 'შემდეგი პროექტი',
    credits: 'გადამღები ჯგუფი',
    aboutKicker: 'თბილისი · 2021 წლიდან',
    aboutTitle: 'ჩვენ შესახებ',
    aboutHeadline: 'ვიღებთ იმას, რაც ხდება — და იმას, რაც უნდა მოხდეს.',
    aboutLead:
      'MGI Production არის თბილისური ვიდეო პროდაქშენი. ვიღებთ რეკლამებს, ღონისძიებებს და ვატარებთ პირდაპირ ეთერებს — იდეიდან საბოლოო მონტაჟამდე.',
    history: 'ისტორია',
    team: 'გუნდი',
    teamLead: 'ადამიანები, რომლებიც ჩვენს ტიტრებში არიან.',
    gear: 'ტექნიკა',
    contactKicker: 'კონტაქტი',
    contactTitle: 'კონტაქტი',
    contactHeadline: 'მოდი, გადავიღოთ.',
    contactLead: 'უფრო მეტი ინფორმაციისთვის მოგვწერეთ Instagram-ზე — პასუხს პირად შეტყობინებაში მიიღებთ.',
    writeDm: 'მოგვწერეთ Instagram-ზე',
    elsewhere: 'სოციალური ქსელები',
    basedIn: 'ბაზა',
    footer: 'სრული ვიდეო წარმოება · თბილისი',
    toTop: 'ზემოთ',
    follow: 'გამოგვყევით Instagram-ზე',
  },
  en: {
    nav: { home: 'Home', work: 'Work', about: 'About', contact: 'Contact' },
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    langName: 'ქართული',
    heroKicker: 'Full video production service',
    heroTop: 'IT’S TIME',
    heroRest: 'TO BRING YOUR STORY TO LIFE',
    heroLead: 'Full video production, from commercials to live broadcasts. Quality, speed and full control of the process.',
    location: 'Tbilisi, Georgia',
    ctaWrite: 'Get in touch',
    ctaWork: 'See our work',
    marquee: ['Streaming', 'Filming', 'Broadcasting', 'Every moment. Perfectly captured.'],
    approach: 'Our approach',
    statement: ['Quality,', 'speed', 'and full control', 'of the process.'],
    statementText:
      'One crew covers it all: directing, camera, lighting, make-up, editing and producing. You talk to one partner, from the first idea to the final cut.',
    stats: { projects: 'Projects on this site', clients: 'Clients and partners', since: 'Since', posts: 'Instagram posts' },
    services: 'Services',
    servicesLead: 'Everything we do, under one roof.',
    selectedWork: 'Selected work',
    allWork: 'All work',
    liveKicker: 'MGI LIVE',
    liveTitle: 'Professional Live Production',
    liveLine: 'Streaming • Filming • Broadcasting',
    liveText:
      'Multi-camera streams from fight nights, festivals and graduation ceremonies. Every moment, perfectly captured.',
    liveCta: 'Live work',
    clients: 'Clients and partners',
    clientsLead: 'Brands, festivals, universities and fight leagues we have worked with.',
    ctaKicker: 'Next scene: yours',
    ctaTitle: 'Have an idea?',
    ctaText: 'Message us on Instagram and let’s turn it into a film.',
    workTitle: 'Work',
    workLead: 'Commercials, events, live streams and backstage, from 2021 to today.',
    filterLabel: 'Filter by category',
    projectsCount: 'projects',
    all: 'All',
    client: 'Client',
    year: 'Year',
    date: 'Date',
    category: 'Category',
    production: 'Production',
    reels: 'Reels',
    reel: 'Reel',
    play: 'Play',
    watchOnInstagram: 'Watch on Instagram',
    backToWork: 'All work',
    nextProject: 'Next project',
    credits: 'Credits',
    aboutKicker: 'Tbilisi · since 2021',
    aboutTitle: 'About',
    aboutHeadline: 'We film what happens, and what should happen.',
    aboutLead:
      'MGI Production is a video production company in Tbilisi. We make commercials, film events and run live broadcasts, from the first idea to the final cut.',
    history: 'History',
    team: 'Team',
    teamLead: 'The people in our credits.',
    gear: 'Gear',
    contactKicker: 'Contact',
    contactTitle: 'Contact',
    contactHeadline: 'Let’s shoot.',
    contactLead: 'For more information, send us a message on Instagram. We reply by direct message.',
    writeDm: 'Message us on Instagram',
    elsewhere: 'Elsewhere',
    basedIn: 'Based in',
    footer: 'Full video production · Tbilisi',
    toTop: 'Back to top',
    follow: 'Follow us on Instagram',
  },
} satisfies Record<Locale, unknown>;

export type Category = 'commercial' | 'event' | 'live' | 'backstage';

export const categories: Record<Category, T> = {
  commercial: { ka: 'რეკლამა', en: 'Commercial' },
  event: { ka: 'ღონისძიება', en: 'Event' },
  live: { ka: 'პირდაპირი ეთერი', en: 'Live stream' },
  backstage: { ka: 'ბექსთეიჯი', en: 'Backstage' },
};

export const services: { key: string; title: T; text: T }[] = [
  {
    key: 'production',
    title: { ka: 'სრული ვიდეო წარმოება', en: 'Full video production' },
    text: {
      ka: 'რეჟისურა, გადაღება, განათება, მაკიაჟი, მონტაჟი და პროდიუსირება — ერთ გუნდში.',
      en: 'Directing, camera, lighting, make-up, editing and producing, all in one crew.',
    },
  },
  {
    key: 'commercials',
    title: { ka: 'რეკლამა', en: 'Commercials' },
    text: {
      ka: 'სარეკლამო რგოლები ბრენდებისთვის, დეველოპერებისთვის, სასტუმროებისა და მაღაზიებისთვის.',
      en: 'Ads for brands, developers, hotels and retail.',
    },
  },
  {
    key: 'live',
    title: { ka: 'პირდაპირი ეთერი', en: 'Live streaming & broadcast' },
    text: {
      ka: 'მრავალკამერიანი ტრანსლაცია სპორტული ღონისძიებებიდან, ფესტივალებიდან და კონფერენციებიდან.',
      en: 'Multi-camera streams from fights, festivals and conferences.',
    },
  },
  {
    key: 'events',
    title: { ka: 'ღონისძიებების გადაღება', en: 'Event filming' },
    text: {
      ka: 'გამოსაშვები საღამოები, ფესტივალები, სპორტული თამაშები და ფეშენ შოუები.',
      en: 'Graduations, festivals, sports games and fashion shows.',
    },
  },
  {
    key: 'photo',
    title: { ka: 'ფოტო და ბექსთეიჯი', en: 'Photography & backstage' },
    text: {
      ka: 'ფოტოები გადასაღები მოედნიდან და ღონისძიებებიდან.',
      en: 'Photos from set and from events.',
    },
  },
  {
    key: 'documentary',
    title: { ka: 'დოკუმენტური', en: 'Documentary' },
    text: { ka: 'დოკუმენტური და სიუჟეტური ფილმები.', en: 'Documentary and story-driven films.' },
  },
];

export type Project = {
  slug: string;
  title: T;
  client: string;
  date: string; // post date, YYYY-MM-DD
  category: Category;
  featured?: boolean;
  summary: T;
  posts: string[]; // Instagram shortcodes, first is the main one
  credits?: { role: T; names: string[] }[];
  /** Optional still for the card and project header, e.g. '/media/radisson-red.jpg'. Falls back to the designed frame. */
  poster?: string;
  /** Optional short muted loop (mp4/webm) shown on the card on hover and in the project header. */
  video?: string;
  /** Optional override for the designed frame: commercial 'flare' | 'sun' | 'slit', event 'beams' | 'spot'. */
  look?: 'flare' | 'sun' | 'slit' | 'beams' | 'spot';
};

const projectList: Project[] = [
  {
    slug: 'caucasus-university-graduation-2026',
    title: { ka: 'კავკასიის უნივერსიტეტი — გამოსაშვები 2026', en: 'Caucasus University Graduation 2026' },
    client: 'Caucasus University',
    date: '2026-07-26',
    category: 'live',
    featured: true,
    summary: {
      ka: 'გამოსაშვები ცერემონიის გადაღება და პირდაპირი ეთერი.',
      en: 'Filming and live production of the graduation ceremony.',
    },
    posts: ['DbQspXItE06', 'DbQo5DPtBWd'],
  },
  {
    slug: 'zeg-storytelling-festival-2026',
    title: { ka: 'ZEG Storytelling Festival 2026', en: 'ZEG Storytelling Festival 2026' },
    client: 'ZEG Festival',
    date: '2026-06-26',
    category: 'event',
    featured: true,
    summary: { ka: 'ფესტივალის გადაღება.', en: 'Filming the festival.' },
    posts: ['DaDPhOktVM5'],
  },
  {
    slug: 'georgia-fashion-week-season-7',
    title: { ka: 'Georgia Fashion Week — სეზონი 7', en: 'Georgia Fashion Week — Season 7' },
    client: 'Georgia Fashion Week',
    date: '2026-06-23',
    category: 'event',
    featured: true,
    summary: { ka: 'სეზონის ოფიციალური ვიდეო.', en: 'The official video of the season.' },
    posts: ['DZ8A1uiCNtf'],
  },
  {
    slug: 'georgian-combat-league',
    title: { ka: 'Georgian Combat League', en: 'Georgian Combat League' },
    client: 'Georgian Combat League',
    date: '2026-05-24',
    category: 'live',
    featured: true,
    summary: { ka: 'ბრძოლების პირდაპირი ტრანსლაცია.', en: 'Live streaming of the fight night.' },
    posts: ['DYuO3v3DdOl'],
  },
  {
    slug: 'gama-fighting-live',
    title: { ka: 'GAMA — პირდაპირი ეთერი', en: 'GAMA — live stream' },
    client: 'GAMA',
    date: '2025-08-26',
    category: 'live',
    summary: { ka: 'საბრძოლო ღონისძიების პირდაპირი ეთერი.', en: 'Live stream of a fight event.' },
    posts: ['DN1RmswWnE1'],
  },
  {
    slug: 'x2-development-built-with-care',
    title: { ka: 'X2 Development — „სახლი, ზრუნვით აშენებული!“', en: 'X2 Development — “A home built with care”' },
    client: 'X2 Development',
    date: '2025-05-02',
    category: 'commercial',
    featured: true,
    summary: { ka: 'სარეკლამო რგოლი ახალი პროექტისთვის.', en: 'A commercial for a new residential project.' },
    posts: ['DJJscn6OIEr', 'DORrEqhDW0K', 'DM-PEL9ti-y'],
    credits: [
      { role: { ka: 'რეჟისორი, ოპერატორი, მონტაჟი', en: 'Director, camera, editing' }, names: ['ილია სამურგანიდი'] },
      { role: { ka: 'პროდიუსერი', en: 'Producer' }, names: ['ნინო ქორიძე'] },
      { role: { ka: 'ოპერატორი', en: 'Camera' }, names: ['ავთო ორდინიძე', 'ირაკლი ონეზაშვილი'] },
      { role: { ka: 'განათება', en: 'Lighting' }, names: ['მიხეილ ჯაფარიძე', 'გიორგი ჭუმბურიძე', 'პაპუნა პეტარიძე'] },
      { role: { ka: 'სეტ დიზაინერი', en: 'Set design' }, names: ['ანზორ ბერიაშვილი'] },
      { role: { ka: 'ვიზაჟი', en: 'Make-up' }, names: ['ნათია ხუბულური'] },
    ],
  },
  {
    slug: 'radisson-red-if-tbilisi-had-a-color',
    title: { ka: 'Radisson RED — „If Tbilisi had a color, it would be Red“', en: 'Radisson RED — “If Tbilisi had a color, it would be Red”' },
    client: 'Radisson RED Tbilisi',
    date: '2025-04-15',
    category: 'commercial',
    featured: true,
    look: 'sun',
    summary: { ka: 'სასტუმროს სარეკლამო ფილმი.', en: 'A brand film for the hotel.' },
    posts: ['DIdw1udoMmm', 'DOjP9eADb6g', 'DNXpldCNzVM'],
    credits: [
      { role: { ka: 'რეჟისორი, დამდგმელი ოპერატორი', en: 'Director, director of photography' }, names: ['ილია სამურგანიდი'] },
      { role: { ka: 'პროდიუსერი', en: 'Producer' }, names: ['ნინო ქორიძე'] },
      { role: { ka: 'მონტაჟის რეჟისორი', en: 'Editor' }, names: ['ლადო გედევანიშვილი'] },
      { role: { ka: 'განათება', en: 'Lighting' }, names: ['მიხეილ ჯაფარიძე', 'ლაშა მარკოზაშვილი', 'ირაკლი ონეზაშვილი'] },
      { role: { ka: 'მაკიაჟი', en: 'Make-up' }, names: ['ნათია ხუბულური'] },
    ],
  },
  {
    slug: 'x2-development-your-home-your-success',
    title: { ka: 'X2 Development — „შენი სახლი, შენი წარმატება“', en: 'X2 Development — “Your home, your success”' },
    client: 'X2 Development',
    date: '2025-03-05',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: ['DG00ILcu7tF'],
    credits: [
      { role: { ka: 'რეჟისორი, ოპერატორი, მონტაჟი', en: 'Director, camera, editing' }, names: ['ილია სამურგანიდი'] },
      { role: { ka: 'პროდიუსერი', en: 'Producer' }, names: ['ნინო ქორიძე'] },
      { role: { ka: 'ოპერატორი', en: 'Camera' }, names: ['ავთო ორდინიძე', 'ირაკლი ონეზაშვილი'] },
      { role: { ka: 'განათება', en: 'Lighting' }, names: ['მიხეილ ჯაფარიძე'] },
      { role: { ka: 'ვიზაჟი', en: 'Make-up' }, names: ['ნათია ხუბულური'] },
      { role: { ka: 'ფოტოგრაფი', en: 'Photographer' }, names: ['მიხეილ პიტიურიშვილი'] },
    ],
  },
  {
    slug: 'caucasus-auto-import',
    title: { ka: 'Caucasus Auto Import', en: 'Caucasus Auto Import' },
    client: 'Caucasus Auto Import',
    date: '2024-10-14',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: ['DBIor4wIRnu'],
  },
  {
    slug: 'fitpass-games-2024',
    title: { ka: 'FITPASS GAMES 2024', en: 'FITPASS GAMES 2024' },
    client: 'Fitpass Georgia',
    date: '2024-10-09',
    category: 'event',
    summary: { ka: '„ბეეეევრი თამაში“ — სპორტული ღონისძიების ვიდეო.', en: 'Lots of games: the sports event on film.' },
    posts: ['DA6Sq-vo9eb'],
  },
  {
    slug: 'ad-black-sea-festival-2024',
    title: { ka: 'Ad Black Sea Festival 2024', en: 'Ad Black Sea Festival 2024' },
    client: 'Ad Black Sea',
    date: '2024-09-16',
    category: 'event',
    summary: {
      ka: 'ჩვენი მოგზაურობა კრეატიულობის საერთაშორისო ფესტივალზე.',
      en: 'Our journey at the International Festival of Creativity.',
    },
    posts: ['DAAZU90ItGe'],
  },
  {
    slug: 'caucasus-university-energy-of-live',
    title: { ka: 'კავკასიის უნივერსიტეტი — „The Energy Of Live“', en: 'Caucasus University — “The Energy Of Live”' },
    client: 'Caucasus University',
    date: '2024-08-20',
    category: 'commercial',
    summary: { ka: 'უნივერსიტეტის ვიდეო.', en: 'A film for the university.' },
    posts: ['C-5LbgcIHZu'],
  },
  {
    slug: 'radisson-red-summer-vibe-fest',
    title: { ka: 'Radisson RED — Summer Vibe Fest', en: 'Radisson RED — Summer Vibe Fest' },
    client: 'Radisson RED Tbilisi',
    date: '2024-06-19',
    category: 'event',
    summary: { ka: 'ზაფხულის ფესტივალის ვიდეო.', en: 'The summer festival on film.' },
    posts: ['C8ZN0TBolkH'],
  },
  {
    slug: 'karvasla',
    title: { ka: 'ქარვასლა', en: 'Karvasla Shopping Mall' },
    client: 'Karvasla',
    date: '2024-02-20',
    category: 'commercial',
    summary: {
      ka: 'სარეკლამო რგოლები სავაჭრო ცენტრისთვის — 2021 და 2024.',
      en: 'Commercials for the shopping mall, in 2021 and 2024.',
    },
    posts: ['C3k7OEusMsB', 'C3kmnxcoOpw', 'C3ke-k4omYp', 'CRG1FxBABbR'],
    credits: [
      { role: { ka: 'რეჟისორი, ოპერატორი', en: 'Director, camera' }, names: ['ილია სამურგანიდი'] },
      { role: { ka: 'განათება, ფლეიბექი', en: 'Lighting, playback' }, names: ['ირაკლი ონეზაშვილი'] },
      { role: { ka: 'მონტაჟი', en: 'Editing' }, names: ['თაკო ასიტაშვილი'] },
      { role: { ka: 'ასისტენტი', en: 'Assistant' }, names: ['გიორგი პიტიურიშვილი'] },
    ],
  },
  {
    slug: 'decor-gallery',
    title: { ka: 'Decor Gallery', en: 'Decor Gallery' },
    client: 'Decor Gallery',
    date: '2024-02-22',
    category: 'commercial',
    summary: { ka: 'რილები ყვავილების მაღაზიისთვის.', en: 'Reels for a flower shop.' },
    posts: ['C3piPJho7n3', 'C3kdoRZopHL'],
  },
  {
    slug: 'fc-new-norchi-dinamoeli',
    title: { ka: 'FC New Norchi Dinamoeli', en: 'FC New Norchi Dinamoeli' },
    client: 'FC New Norchi Dinamoeli',
    date: '2024-02-19',
    category: 'event',
    summary: { ka: 'საფეხბურთო კლუბთან პარტნიორობა.', en: 'A partnership with the football club.' },
    posts: ['C3jyTrMI7tl'],
  },
  {
    slug: 'brand-backstage-2025',
    title: { ka: 'ბექსთეიჯი — GPC და ევროპის უნივერსიტეტი', en: 'Backstage — GPC and European University' },
    client: 'GPC · European University',
    date: '2025-08-05',
    category: 'backstage',
    summary: { ka: 'ფოტოები გადასაღები მოედნიდან.', en: 'Photos from set.' },
    posts: ['DM-OMVdtVee', 'DM-MapNNjzM'],
  },
];

export const clients = [
  'Caucasus University',
  'Radisson RED Tbilisi',
  'X2 Development',
  'Georgia Fashion Week',
  'Georgian Combat League',
  'ZEG Storytelling Festival',
  'GAMA',
  'European University',
  'GPC',
  'Fitpass Georgia',
  'Caucasus Auto Import',
  'Karvasla',
  'Ad Black Sea',
  'Decor Gallery',
  'FC New Norchi Dinamoeli',
];

export const history: { year: string; title: T; text: T }[] = [
  {
    year: '2021',
    title: { ka: 'MGI advertising', en: 'MGI advertising' },
    text: {
      ka: 'პირველი პროექტები: ფოტოგრაფია, დოკუმენტური გადაღება, რეკლამები და სტრიმინგი.',
      en: 'First projects: photography, documentary filming, commercials and streaming.',
    },
  },
  {
    year: '2023',
    title: { ka: 'MGI LIVE', en: 'MGI LIVE' },
    text: { ka: 'პირდაპირი ეთერების მიმართულება.', en: 'Live streaming becomes its own line of work.' },
  },
  {
    year: '2024',
    title: { ka: 'ახალი კლიენტები', en: 'New clients' },
    text: {
      ka: 'Radisson RED, კავკასიის უნივერსიტეტი, Fitpass, ქარვასლა და Ad Black Sea ფესტივალი.',
      en: 'Radisson RED, Caucasus University, Fitpass, Karvasla and the Ad Black Sea festival.',
    },
  },
  {
    year: '2025',
    title: { ka: 'MGI Production', en: 'MGI Production' },
    text: {
      ka: 'ახალი სახელი და სრული ვიდეო წარმოება: ხარისხი, სისწრაფე და სრული კონტროლი პროცესზე.',
      en: 'A new name and full video production: quality, speed and full control of the process.',
    },
  },
  {
    year: '2026',
    title: { ka: 'პირდაპირი ეთერი და ღონისძიებები', en: 'Live production and events' },
    text: {
      ka: 'Georgia Fashion Week, Georgian Combat League, ZEG ფესტივალი და გამოსაშვები ცერემონიები.',
      en: 'Georgia Fashion Week, Georgian Combat League, the ZEG festival and graduation ceremonies.',
    },
  },
];

export const team: { name: T; role: T; instagram?: string }[] = [
  { name: { ka: 'ილია სამურგანიდი', en: 'Ilia Samurganidi' }, role: { ka: 'რეჟისორი, ოპერატორი, მონტაჟი', en: 'Director, DOP, editor' }, instagram: 'ilia_samurganidi' },
  { name: { ka: 'ნინო ქორიძე', en: 'Nino Koridze' }, role: { ka: 'პროდიუსერი', en: 'Producer' } },
  { name: { ka: 'ირაკლი ონეზაშვილი', en: 'Irakli Onezashvili' }, role: { ka: 'ოპერატორი, განათება', en: 'Camera, lighting' } },
  { name: { ka: 'ავთო ორდინიძე', en: 'Avto Ordinidze' }, role: { ka: 'ოპერატორი', en: 'Camera' } },
  { name: { ka: 'მიხეილ ჯაფარიძე', en: 'Mikheil Japaridze' }, role: { ka: 'განათება', en: 'Lighting' } },
  { name: { ka: 'ნათია ხუბულური', en: 'Natia Khubuluri' }, role: { ka: 'ვიზაჟისტი', en: 'Make-up artist' } },
  { name: { ka: 'ლადო გედევანიშვილი', en: 'Lado Gedevanishvili' }, role: { ka: 'მონტაჟის რეჟისორი', en: 'Editor' } },
  { name: { ka: 'ანზორ ბერიაშვილი', en: 'Anzor Beriashvili' }, role: { ka: 'სეტ დიზაინერი', en: 'Set designer' } },
  { name: { ka: 'მიხეილ პიტიურიშვილი', en: 'Mikheil Pitiurishvili' }, role: { ka: 'ფოტოგრაფი', en: 'Photographer' } },
];

export const projectYear = (p: Project) => p.date.slice(0, 4);
export const instagramUrl = (code: string) => `https://www.instagram.com/p/${code}/`;

const monthsKa = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'];
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "15 April 2025" / "15 აპრილი, 2025" */
export const formatDate = (iso: string, lang: Locale) => {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'ka' ? `${d} ${monthsKa[m - 1]}, ${y}` : `${d} ${monthsEn[m - 1]} ${y}`;
};
/** Slate-style stamp: 2025.04.15 */
export const stampDate = (iso: string) => iso.replaceAll('-', '.');
/** Projects newest first; the order used for numbering across the site. */
// Thumbnails dropped into public/work/<slug>.jpg are picked up automatically (scripts/scan-media.mjs).
const found = media as Record<string, { poster?: string; video?: string }>;
export const projects: Project[] = projectList.map((p) => ({ ...found[p.slug], ...p }));

export const projectsByDate = [...projects].sort((a, b) => b.date.localeCompare(a.date));
/** Small stable hash, used to vary the designed card art per project. */
export const seed = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295;
};
export const stats = { projects: projects.length, clients: clients.length, since: 2021, posts: 52 };

// Latin spellings for names that appear in Georgian in the credits.
const latinNames: Record<string, string> = {
  'გიორგი ჭუმბურიძე': 'Giorgi Chumburidze',
  'პაპუნა პეტარიძე': 'Papuna Petaridze',
  'ლაშა მარკოზაშვილი': 'Lasha Markozashvili',
  'თაკო ასიტაშვილი': 'Tako Asitashvili',
  'გიორგი პიტიურიშვილი': 'Giorgi Pitiurishvili',
};
/** A credited name in the page language. */
export const personName = (ka: string, lang: Locale) =>
  lang === 'ka' ? ka : (team.find((m) => m.name.ka === ka)?.name.en ?? latinNames[ka] ?? ka);
