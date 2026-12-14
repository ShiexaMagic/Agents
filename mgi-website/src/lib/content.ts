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
  youtube: 'https://www.youtube.com/@mgiproduction',
  // The profile shows no email or phone; enquiries go by Instagram DM for now.
  dm: 'https://ig.me/m/mgi.production',
};

export const ui = {
  ka: {
    nav: { home: 'მთავარი', work: 'ნამუშევრები', live: 'ლაივ პროდაქშენი', about: 'ჩვენ შესახებ', contact: 'კონტაქტი' },
    skip: 'კონტენტზე გადასვლა',
    menu: 'მენიუ',
    close: 'დახურვა',
    langName: 'English',
    heroKicker: 'სრული ვიდეო წარმოება',
    heroTop: 'დროა,',
    heroRest: 'გავაცოცხლოთ თქვენი ისტორია',
    heroLead: 'სრული ვიდეო წარმოება: რეკლამიდან პირდაპირ ეთერამდე. ხარისხი, სისწრაფე და სრული კონტროლი პროცესზე.',
    location: 'თბილისი, საქართველო',
    ctaWrite: 'მოგვწერეთ',
    ctaWork: 'ნახეთ ნამუშევრები',
    marquee: ['სტრიმინგი', 'გადაღება', 'ტრანსლაცია', 'ყოველი მომენტი იდეალურად აღბეჭდილი'],
    approach: 'ჩვენი მიდგომა',
    statement: ['ხარისხი,', 'სისწრაფე', 'და სრული კონტროლი', 'პროცესზე.'],
    statementText:
      'ერთი გუნდი ფარავს ყველაფერს: რეჟისურას, გადაღებას, განათებას, მაკიაჟს, მონტაჟსა და პროდიუსირებას. თქვენ ერთ პარტნიორთან საუბრობთ, იდეიდან საბოლოო მონტაჟამდე.',
    stats: { projects: 'პროექტი საიტზე', clients: 'კლიენტი და პარტნიორი', since: 'წლიდან', posts: 'ვიდეო YouTube-ზე' },
    services: 'სერვისები',
    servicesLead: 'ყველაფერი, რასაც ვაკეთებთ, ერთ ჭერქვეშ.',
    selectedWork: 'რჩეული ნამუშევრები',
    allWork: 'ყველა ნამუშევარი',
    liveKicker: 'MGI LIVE',
    liveTitle: 'პროფესიონალური პირდაპირი ეთერი',
    liveLine: 'სტრიმინგი • გადაღება • ტრანსლაცია',
    liveText:
      'მრავალკამერიანი ტრანსლაცია ბრძოლების საღამოებიდან, ფესტივალებიდან და გამოსაშვები ცერემონიებიდან. ყოველი მომენტი იდეალურად აღბეჭდილი.',
    liveCta: 'პირდაპირი ეთერები',
    clients: 'კლიენტები და პარტნიორები',
    clientsLead: 'ბრენდები, ფესტივალები, უნივერსიტეტები და სპორტული ლიგები, რომლებთანაც ვიმუშავეთ.',
    ctaKicker: 'შემდეგი კადრი თქვენია',
    ctaTitle: 'გაქვთ იდეა?',
    ctaText: 'მოგვწერეთ Instagram-ზე და ერთად ვაქციოთ ის ვიდეოდ.',
    workTitle: 'ნამუშევრები',
    workLead: 'რეკლამები, ღონისძიებები, პირდაპირი ეთერები და ბექსთეიჯი 2014 წლიდან დღემდე.',
    filterLabel: 'კატეგორიის მიხედვით',
    projectsCount: 'პროექტი',
    all: 'ყველა',
    client: 'კლიენტი',
    year: 'წელი',
    date: 'თარიღი',
    category: 'კატეგორია',
    production: 'პროდაქშენი',
    reels: 'ვიდეოები',
    reel: 'ვიდეო',
    play: 'ნახვა',
    watchOnInstagram: 'ნახეთ Instagram-ზე',
    watchOnYouTube: 'ნახეთ YouTube-ზე',
    backToWork: 'ყველა ნამუშევარი',
    nextProject: 'შემდეგი პროექტი',
    credits: 'გადამღები ჯგუფი',
    aboutKicker: 'თბილისი · 2014 წლიდან',
    aboutTitle: 'ჩვენ შესახებ',
    aboutHeadline: 'ვიღებთ იმას, რაც ხდება, და იმას, რაც უნდა მოხდეს.',
    aboutLead:
      'MGI Production არის თბილისური ვიდეო პროდაქშენი. ვიღებთ რეკლამებს, ღონისძიებებს და ვატარებთ პირდაპირ ეთერებს, იდეიდან საბოლოო მონტაჟამდე.',
    history: 'ისტორია',
    team: 'გუნდი',
    teamLead: 'ადამიანები, რომლებიც ჩვენს ტიტრებში არიან.',
    gear: 'ტექნიკა',
    contactKicker: 'კონტაქტი',
    contactTitle: 'კონტაქტი',
    contactHeadline: 'მოდი, გადავიღოთ.',
    contactLead: 'დაგვირეკეთ, მოგვწერეთ ელფოსტაზე ან Instagram-ზე.',
    callOrWrite: 'დაგვირეკეთ ან მოგვწერეთ',
    writeDm: 'მოგვწერეთ Instagram-ზე',
    elsewhere: 'სოციალური ქსელები',
    basedIn: 'ბაზა',
    footer: 'სრული ვიდეო წარმოება · თბილისი',
    toTop: 'ზემოთ',
    follow: 'გამოგვყევით Instagram-ზე',
  },
  en: {
    nav: { home: 'Home', work: 'Work', live: 'Live production', about: 'About', contact: 'Contact' },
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
    stats: { projects: 'Projects on this site', clients: 'Clients and partners', since: 'Since', posts: 'Videos on YouTube' },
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
    workLead: 'Commercials, events, live streams and backstage, from 2014 to today.',
    filterLabel: 'Filter by category',
    projectsCount: 'projects',
    all: 'All',
    client: 'Client',
    year: 'Year',
    date: 'Date',
    category: 'Category',
    production: 'Production',
    reels: 'Videos',
    reel: 'Video',
    play: 'Play',
    watchOnInstagram: 'Watch on Instagram',
    watchOnYouTube: 'Watch on YouTube',
    backToWork: 'All work',
    nextProject: 'Next project',
    credits: 'Credits',
    aboutKicker: 'Tbilisi · since 2014',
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
    contactLead: 'Call us, email us or send a message on Instagram.',
    callOrWrite: 'Call or write',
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
      ka: 'რეჟისურა, გადაღება, განათება, მაკიაჟი, მონტაჟი და პროდიუსირება ერთ გუნდში.',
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

/** The six projects shown on the home page unless changed in /admin. */
export const featuredOrder = [
  'radisson-red-if-tbilisi-had-a-color',
  'georgia-fashion-week-season-7',
  'georgian-combat-league',
  'x2-development-built-with-care',
  'mazda-for-your-safety',
  'edbf-dragon-boat-euro-cup-batumi-2025',
];

export type Project = {
  slug: string;
  title: T;
  client: string;
  date: string; // post date, YYYY-MM-DD, or just YYYY when only the year is known
  category: Category;
  featured?: boolean;
  summary: T;
  posts: string[]; // Instagram shortcodes, first is the main one
  /** YouTube video ids (youtube.com/user/MGIstudio), shown before the Instagram reels. */
  youtube?: string[];
  /** Facebook video/post URLs, embedded with Facebook's player. */
  facebook?: string[];
  /** Any other link (Vimeo, a news article…), shown as a button. */
  link?: string;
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
    title: { ka: 'კავკასიის უნივერსიტეტი: გამოსაშვები 2026', en: 'Caucasus University Graduation 2026' },
    client: 'Caucasus University',
    date: '2026-07-26',
    category: 'live',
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
    summary: { ka: 'ფესტივალის გადაღება.', en: 'Filming the festival.' },
    posts: ['DaDPhOktVM5'],
  },
  {
    slug: 'georgia-fashion-week-season-7',
    title: { ka: 'Georgia Fashion Week: სეზონი 7', en: 'Georgia Fashion Week: Season 7' },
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
    title: { ka: 'GAMA: პირდაპირი ეთერი', en: 'GAMA: live stream' },
    client: 'GAMA',
    date: '2025-08-26',
    category: 'live',
    summary: { ka: 'საბრძოლო ღონისძიების პირდაპირი ეთერი.', en: 'Live stream of a fight event.' },
    posts: ['DN1RmswWnE1'],
  },
  {
    slug: 'x2-development-built-with-care',
    title: { ka: 'X2 Development: „სახლი, ზრუნვით აშენებული!“', en: 'X2 Development: “A home built with care”' },
    client: 'X2 Development',
    date: '2025-05-02',
    category: 'commercial',
    featured: true,
    summary: { ka: 'სარეკლამო რგოლი ახალი პროექტისთვის.', en: 'A commercial for a new residential project.' },
    youtube: ['fULGLpOphmA'],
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
    title: { ka: 'Radisson RED: „If Tbilisi had a color, it would be Red“', en: 'Radisson RED: “If Tbilisi had a color, it would be Red”' },
    client: 'Radisson RED Tbilisi',
    date: '2025-04-15',
    category: 'commercial',
    featured: true,
    look: 'sun',
    summary: { ka: 'სასტუმროს სარეკლამო ფილმი.', en: 'A brand film for the hotel.' },
    youtube: ['1mA4A-UUpxg'],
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
    title: { ka: 'X2 Development: „შენი სახლი, შენი წარმატება“', en: 'X2 Development: “Your home, your success”' },
    client: 'X2 Development',
    date: '2025-03-05',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    youtube: ['FkJ8gMHDGKw'],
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
    summary: { ka: '„ბეეეევრი თამაში“: სპორტული ღონისძიების ვიდეო.', en: 'Lots of games: the sports event on film.' },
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
    title: { ka: 'კავკასიის უნივერსიტეტი: „The Energy Of Live“', en: 'Caucasus University: “The Energy Of Live”' },
    client: 'Caucasus University',
    date: '2024-08-20',
    category: 'commercial',
    summary: { ka: 'უნივერსიტეტის ვიდეო.', en: 'A film for the university.' },
    posts: ['C-5LbgcIHZu'],
  },
  {
    slug: 'radisson-red-summer-vibe-fest',
    title: { ka: 'Radisson RED: Summer Vibe Fest', en: 'Radisson RED: Summer Vibe Fest' },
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
      ka: 'სარეკლამო რგოლები სავაჭრო ცენტრისთვის, 2021 და 2024.',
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
    title: { ka: 'ბექსთეიჯი: GPC და ევროპის უნივერსიტეტი', en: 'Backstage: GPC and European University' },
    client: 'GPC · European University',
    date: '2025-08-05',
    category: 'backstage',
    summary: { ka: 'ფოტოები გადასაღები მოედნიდან.', en: 'Photos from set.' },
    posts: ['DM-OMVdtVee', 'DM-MapNNjzM'],
  },
  {
    slug: 'x2-development-build-your-future',
    title: { ka: 'X2 Development: „ერთად ავაშენოთ შენი მომავალი!“', en: 'X2 Development: “Let’s build your future together”' },
    client: 'X2 Development',
    date: '2025-12-30',
    category: 'commercial',
    summary: { ka: 'სარეკლამო კამპანია დეველოპერისთვის.', en: 'An ad campaign for the developer.' },
    posts: [],
    youtube: ['E8OjXZLRtpQ', 'bFMSX3eygQM'],
  },
  {
    slug: 'fc-tbilisi-georgian-league-3',
    title: { ka: 'FC Tbilisi vs FC Margveti, მესამე ლიგა', en: 'FC Tbilisi vs FC Margveti, Georgian League 3' },
    client: 'FC Tbilisi',
    date: '2026-03-05',
    category: 'live',
    summary: { ka: 'საფეხბურთო მატჩის პირდაპირი ტრანსლაცია.', en: 'Live broadcast of the football match.' },
    posts: [],
    youtube: ['wdjfBAaYqSw'],
  },
  {
    slug: 'zeg-storytelling-festival-2025',
    title: { ka: 'ZEG Storytelling Festival 2025', en: 'ZEG Storytelling Festival 2025' },
    client: 'ZEG Festival',
    date: '2025-11-16',
    category: 'event',
    summary: { ka: '141 სპიკერი 44 ქვეყნიდან, პანელები, პერფორმანსები და ლაივ ჟურნალისტიკის შოუ.', en: '141 speakers from 44 countries, panels, performances and a live journalism show.' },
    posts: [],
    youtube: ['_M4XAXmNUAI'],
  },
  {
    slug: 'edbf-dragon-boat-euro-cup-batumi-2025',
    title: { ka: 'ევროპის თასი დრაგონ ბოათში: ბათუმი 2025', en: 'EDBF Dragon Boat Euro Cup: Batumi 2025' },
    client: 'EDBF',
    date: '2025-06-07',
    featured: true,
    category: 'live',
    summary: { ka: 'ევროპის თასის ორდღიანი პირდაპირი ტრანსლაცია ბათუმიდან.', en: 'Two days of live broadcasting from the European cup in Batumi.' },
    posts: [],
    youtube: ['aGanrivA40o', 'rkMxPQ1Ah-Y', 'yRp8FJx6YOw', 'gS_LYxMqR30'],
  },
  {
    slug: 'euroins-smile-day',
    title: { ka: 'Euroins: #ღიმილისდღე', en: 'Euroins: #SmileDay' },
    client: 'Euroins',
    date: '2025-02-17',
    category: 'commercial',
    summary: { ka: 'სარეკლამო ვიდეო სადაზღვევო კომპანიისთვის.', en: 'A video for the insurance company.' },
    posts: [],
    youtube: ['asOGLFgopyE'],
  },
  {
    slug: 'gpc-pharmacy',
    title: { ka: 'ჯიპისი აფთიაქი: GPC', en: 'GPC Pharmacy' },
    client: 'GPC',
    date: '2023',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლები აფთიაქების ქსელისთვის, მათ შორის საახალწლო კამპანია.', en: 'Ads for the pharmacy chain, including a New Year campaign.' },
    posts: [],
    youtube: ['t3DfoHks67Y', 'sr2zaPOCigE'],
  },
  {
    slug: 'freakydog',
    title: { ka: 'Freakydog • ფრიქიდოგი', en: 'Freakydog' },
    client: 'Freakydog',
    date: '2022',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['GxQukwY07Rk'],
  },
  {
    slug: 'caucasus-university-graduation-2022',
    title: { ka: 'კავკასიის უნივერსიტეტი: გამოსაშვები 2022', en: 'Caucasus University Graduation 2022' },
    client: 'Caucasus University',
    date: '2022',
    category: 'event',
    summary: { ka: 'გამოსაშვები ცერემონიის ვიდეო.', en: 'The graduation ceremony on film.' },
    posts: [],
    youtube: ['luO-wF_DRqo'],
  },
  {
    slug: 'vino-and-vino',
    title: { ka: 'VINO & VINO: შენი მეგზური ღვინის სამყაროში', en: 'VINO & VINO: your guide to the world of wine' },
    client: 'VINO & VINO',
    date: '2023',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['0LQeGKAG1RA'],
  },
  {
    slug: 'ska-juice-bar-championships',
    title: { ka: 'SKA Juice Bar Championships', en: 'SKA Juice Bar Championships' },
    client: 'SKA Juice Bar',
    date: '2023',
    category: 'event',
    summary: { ka: 'ჩემპიონატის ვიდეო.', en: 'The championship on film.' },
    posts: [],
    youtube: ['_mECY3aoYxY'],
  },
  {
    slug: 'allprint',
    title: { ka: 'Allprint: ბეჭდვის სერვისი', en: 'Allprint: printing services' },
    client: 'Allprint',
    date: '2021',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['hCoCmYaNh2o'],
  },
  {
    slug: 'julius-meinl-pay-with-a-poem-2019',
    title: { ka: 'Julius Meinl: #PayWithAPoem 2019', en: 'Julius Meinl: #PayWithAPoem 2019' },
    client: 'Julius Meinl',
    date: '2019',
    category: 'event',
    summary: { ka: 'კამპანიის ვიდეო საქართველოში.', en: 'The campaign in Georgia, on film.' },
    posts: [],
    youtube: ['zgPNTREtRc0'],
  },
  {
    slug: 'mazda-for-your-safety',
    title: { ka: 'MAZDA: „თქვენი უსაფრთხოებისთვის!“', en: 'MAZDA: “For your safety!”' },
    client: 'Mazda',
    date: '2019',
    featured: true,
    category: 'commercial',
    summary: { ka: 'შვიდ ფილმიანი სერია ცნობილ სახეებთან ერთად.', en: 'A series of seven films with well-known faces.' },
    posts: [],
    youtube: ['OHWSe1PY-oI', 'dOY_2TDpoFM', '_yv54jw0kFg', 'r0b2-dUzhJY', 'QGsIvmvInP0', 'HIIOgqUpuqU', '_l_d99Sb3H8'],
  },
  {
    slug: 'volvo-xc90',
    title: { ka: 'VOLVO XC90', en: 'VOLVO XC90' },
    client: 'Volvo',
    date: '2019',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['luVtklypuEo'],
  },
  {
    slug: 'rompetrol-georgia',
    title: { ka: 'Rompetrol Georgia', en: 'Rompetrol Georgia' },
    client: 'Rompetrol',
    date: '2019',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['QiCio7vtA4E'],
  },
  {
    slug: 'coco-sko',
    title: { ka: 'COCO SKO: Exclusive Footwear', en: 'COCO SKO: Exclusive Footwear' },
    client: 'COCO SKO',
    date: '2019',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი ფეხსაცმლის ბრენდისთვის.', en: 'A commercial for the footwear brand.' },
    posts: [],
    youtube: ['3PmkYywUIaQ'],
  },
  {
    slug: 'tbc-insurance-dont-rush',
    title: { ka: 'თიბისი დაზღვევა: #არიჩქარო', en: 'TBC Insurance: #DontRush' },
    client: 'TBC Insurance',
    date: '2018',
    category: 'commercial',
    summary: { ka: 'სამნაწილიანი კამპანია უსაფრთხო მოძრაობაზე.', en: 'A three-part road safety campaign.' },
    posts: [],
    youtube: ['gUGO9wiHGgM', 'ewTHiTV9zhc', '164zRtQckUc'],
  },
  {
    slug: 'roniko',
    title: { ka: 'Roniko', en: 'Roniko' },
    client: 'Roniko',
    date: '2018',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლები.', en: 'Commercials.' },
    posts: [],
    youtube: ['T9Jff0zz51o', 'oE-nxSaX8rk'],
  },
  {
    slug: 'trophy-expeditions',
    title: { ka: 'Trophy Off-road ექსპედიციები', en: 'Trophy off-road expeditions' },
    client: 'Trophy Expedition',
    date: '2017',
    category: 'event',
    summary: { ka: 'ოფროუდ ექსპედიციები რაჭასა და აჭარა-გურიაში.', en: 'Off-road expeditions in Racha and Adjara-Guria.' },
    posts: [],
    youtube: ['boLchocNtOQ', 'crbRxifzMVQ', 'mvhWEKDSUoQ'],
  },
  {
    slug: 'evroraft-champ-2017',
    title: { ka: '#EvroRaftChamp 2017: ჯომარდელთა ევროპის თასი', en: '#EvroRaftChamp 2017: European Rafting Cup' },
    client: 'EvroRaft',
    date: '2017',
    category: 'event',
    summary: { ka: 'ჯომარდობის ევროპის თასის ვიდეო.', en: 'The European rafting cup on film.' },
    posts: [],
    youtube: ['jhrBonI3tPg'],
  },
  {
    slug: 'amantis-vital-sport-hotel',
    title: { ka: 'AMANTIS Vital Sport Hotel', en: 'AMANTIS Vital Sport Hotel' },
    client: 'AMANTIS',
    date: '2016',
    category: 'commercial',
    summary: { ka: 'სასტუმროს სარეკლამო ფილმი.', en: 'A film for the hotel.' },
    posts: [],
    youtube: ['vwTnsyicsUU'],
  },
  {
    slug: 'fresco-supermarkets',
    title: { ka: 'სუპერმარკეტების ქსელი „ფრესკო“', en: 'Fresco supermarkets' },
    client: 'Fresco',
    date: '2015',
    category: 'commercial',
    summary: { ka: 'ექვსი რგოლი ქსელის ახალი ფილიალებისთვის.', en: 'Six spots for the chain’s new stores.' },
    posts: [],
    youtube: ['LIeG88foNoM', 'v0o1XRSWtLg', 'gan1TMi05hU', 'eV33cZvhFHU', 'Sez8wzPY5eg', 'Osfk_dAWzcM'],
  },
  {
    slug: 'aversi',
    title: { ka: 'Aversi', en: 'Aversi' },
    client: 'Aversi',
    date: '2015',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['emKGnQycvEQ'],
  },
  {
    slug: 'g-and-a-logistics',
    title: { ka: 'G&A Logistics', en: 'G&A Logistics' },
    client: 'G&A Logistics',
    date: '2014',
    category: 'commercial',
    summary: { ka: 'კორპორატიული ვიდეო.', en: 'A corporate film.' },
    posts: [],
    youtube: ['cE5HG3gdZ1Q'],
  },
  {
    slug: 'agrotek',
    title: { ka: 'შ.პ.ს. აგროტეკი', en: 'Agrotek' },
    client: 'Agrotek',
    date: '2014',
    category: 'commercial',
    summary: { ka: 'სარეკლამო რგოლი.', en: 'A commercial.' },
    posts: [],
    youtube: ['QoLgKL3SMgs'],
  },
];

export const clients = [
  'Radisson RED Tbilisi',
  'Volvo',
  'Mazda',
  'Rompetrol Georgia',
  'TBC Insurance',
  'Julius Meinl',
  'Aversi',
  'GPC',
  'Euroins',
  'Georgia Fashion Week',
  'Georgian Combat League',
  'ZEG Storytelling Festival',
  'EDBF Dragon Boat Euro Cup',
  'X2 Development',
  'Caucasus University',
  'European University',
  'Fresco',
  'Fitpass Georgia',
  'Karvasla',
  'AMANTIS Vital Sport Hotel',
  'Roniko',
  'VINO & VINO',
  'G&A Logistics',
  'Agrotek',
  'Allprint',
  'Freakydog',
  'SKA Juice Bar',
  'COCO SKO',
  'FC Tbilisi',
  'GAMA',
  'Caucasus Auto Import',
  'Ad Black Sea',
  'Decor Gallery',
  'FC New Norchi Dinamoeli',
];

export const history: { year: string; title: T; text: T }[] = [
  {
    year: '2014',
    title: { ka: 'პირველი რეკლამები', en: 'First commercials' },
    text: { ka: 'ფრესკო, Aversi, G&A Logistics, აგროტეკი და აგრარული პროექტების ვიდეოები.', en: 'Fresco, Aversi, G&A Logistics, Agrotek and films for agricultural programmes.' },
  },
  {
    year: '2017',
    title: { ka: 'ექსპედიციები და სპორტი', en: 'Expeditions and sport' },
    text: { ka: 'ოფროუდ ექსპედიციები, ჯომარდობის ევროპის თასი და თიბისი დაზღვევის კამპანია.', en: 'Off-road expeditions, the European rafting cup and a campaign for TBC Insurance.' },
  },
  {
    year: '2019',
    title: { ka: 'დიდი ბრენდები', en: 'Big brands' },
    text: { ka: 'Mazda, Volvo, Rompetrol და Julius Meinl.', en: 'Mazda, Volvo, Rompetrol and Julius Meinl.' },
  },
  {
    year: '2023',
    title: { ka: 'MGI LIVE', en: 'MGI LIVE' },
    text: { ka: 'პირდაპირი ეთერები ხდება ცალკე მიმართულება.', en: 'Live streaming becomes its own line of work.' },
  },
  {
    year: '2025',
    title: { ka: 'MGI Production', en: 'MGI Production' },
    text: { ka: 'ახალი სახელი. Radisson RED, X2 Development, ZEG ფესტივალი და ევროპის თასი დრაგონ ბოათში ბათუმში.', en: 'A new name. Radisson RED, X2 Development, the ZEG festival and the Dragon Boat Euro Cup in Batumi.' },
  },
  {
    year: '2026',
    title: { ka: 'პირდაპირი ეთერი და ღონისძიებები', en: 'Live production and events' },
    text: { ka: 'Georgia Fashion Week, Georgian Combat League, საფეხბურთო ტრანსლაციები და გამოსაშვები ცერემონიები.', en: 'Georgia Fashion Week, Georgian Combat League, football broadcasts and graduation ceremonies.' },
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

/** People to call or email (Contact page and footer). */
// slug: the person's card page, mgi.ge/<slug>. photo: a file in public/people/ (empty = initials).
export const contacts: {
  slug: string; name: { ka: string; en: string }; role: { ka: string; en: string };
  email: string; phone: string; photo?: string; card?: boolean;
  // Shown under "Bank details" on the card page; each row copies on tap.
  bank?: { banks: { bank: 'bog' | 'tbc'; iban: string; ie?: boolean }[]; id?: string };
}[] = [
  { slug: 'ilia', name: { ka: 'ილია სამურგანიდი', en: 'Ilia Samurganidi' }, role: { ka: 'რეჟისორი', en: 'Director' }, email: 'ilia@mgi.ge', phone: '+995 591 88 21 22', photo: 'people/ilia.jpg', card: true,
    bank: { banks: [{ bank: 'bog', iban: 'GE82BG0000000160912149' }, { bank: 'tbc', iban: 'GE13TB7736545061100005' }, { bank: 'bog', iban: 'GE57BG0000000525235190', ie: true }], id: '01021009335' } },
  { slug: 'nino', name: { ka: 'ნინო ქორიძე', en: 'Nino Koridze' }, role: { ka: 'პროდიუსერი', en: 'Producer' }, email: 'nino@mgi.ge', phone: '+995 599 98 64 44' },
];
export const site = { url: 'https://mgi.ge', host: 'mgi.ge', company: 'MGI Production' };

/** Text on the personal contact card pages (mgi.ge/ilia). */
export const card = {
  save: { ka: 'კონტაქტის შენახვა', en: 'Save contact' },
  call: { ka: 'დარეკვა', en: 'Call' },
  email: { ka: 'ელფოსტა', en: 'Email' },
  phone: { ka: 'ტელეფონი', en: 'Phone' },
  website: { ka: 'ვებსაიტი', en: 'Website' },
  scan: { ka: 'დაასკანერეთ და გახსენით ეს გვერდი', en: 'Scan to open this card' },
  qrDownload: { ka: 'QR კოდის ჩამოტვირთვა', en: 'Download QR code' },
  bank: { ka: 'საბანკო რეკვიზიტები', en: 'Bank details' },
  bog: { ka: 'საქართველოს ბანკი', en: 'Bank of Georgia' },
  tbc: { ka: 'თიბისი ბანკი', en: 'TBC Bank' },
  recipient: { ka: 'მიმღები', en: 'Recipient' },
  id: { ka: 'პირადი ნომერი', en: 'ID number' },
  tapCopy: { ka: 'შეეხეთ დასაკოპირებლად', en: 'Tap to copy' },
  copied: { ka: 'დაკოპირდა', en: 'Copied' },
  ie: { ka: 'ინდ. მეწარმე', en: 'Sole proprietor' },
};
export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`;

/** The Live production page: the PTZ camera truck and what it brings. */
export const live = {
  kicker: { ka: 'ლაივ პროდაქშენი · PTZ კამერების მანქანა', en: 'Live production · PTZ camera truck' },
  title: { ka: 'პირდაპირი ეთერი ნებისმიერი ადგილიდან.', en: 'Live, from anywhere.' },
  lead: {
    ka: 'სრულად აღჭურვილი სატრანსლაციო მანქანა: 12 კამერა, რიპლეი, გრაფიკა, ხმა და სტრიმინგი ყველა პლატფორმაზე, სტადიონიდან მთის მწვერვალამდე.',
    en: 'A fully equipped broadcast truck: 12 cameras, replay, graphics, sound and streaming to every platform, from a stadium to a mountain top.',
  },
  scroll: { ka: 'ჩამოსქროლეთ და მანქანა დატრიალდება', en: 'Scroll to turn the truck' },
  figures: [
    { value: '12', label: { ka: 'კამერა ეთერში', en: 'cameras live' } },
    { value: '8', label: { ka: 'კამერა რიპლეიზე', en: 'replay cameras' } },
    { value: '5', label: { ka: 'ცალკეული სტრიმი ერთდროულად', en: 'separate streams at once' } },
    { value: '60p', label: { ka: 'Full HD 1920×1080, 50p / 60p', en: 'Full HD 1920×1080, 50p / 60p' } },
  ],
  kitTitle: { ka: 'რა გვაქვს', en: 'What we bring' },
  // The 3D van is built on a CC-BY 4.0 model, which asks for this credit.
  modelCredit: {
    ka: '3D მოდელი: „Ford Transit With Light Bar“, ავტორი circlegent (Sketchfab), CC BY 4.0. შეცვლილია MGI-ს ლივრეით.',
    en: '3D model: “Ford Transit With Light Bar” by circlegent (Sketchfab), CC BY 4.0. Modified with the MGI livery.',
  },
  kit: [
    {
      title: { ka: 'კამერები', en: 'Cameras' },
      items: [
        { ka: '12-კამერიანი პირდაპირი ტრანსლაცია', en: '12-camera live streaming' },
        { ka: '8-კამერიანი რიპლეი', en: '8-camera replay' },
        { ka: 'HD 1920×1080, 50p / 60p', en: 'HD 1920×1080, 50p / 60p' },
        { ka: 'Sony FX6 და FX3', en: 'Sony FX6 and FX3' },
        { ka: 'PTZ კამერები და ტრეკინგი', en: 'PTZ cameras and camera tracking' },
        { ka: '360° დრონი', en: '360° drone' },
        { ka: 'კრანი', en: 'Crane' },
      ],
    },
    {
      title: { ka: 'რეჟისურა და ინჟინერია', en: 'Control room' },
      items: [
        { ka: 'ონლაინ გრაფიკა', en: 'Online graphics' },
        { ka: 'ხმის ინჟინერია', en: 'Sound engineering' },
        { ka: 'ვიდეო ინჟინერია', en: 'Video engineering' },
        { ka: 'მონიტორები', en: 'Monitors' },
        { ka: 'რეჟისურა სხვა ქვეყნიდან', en: 'Directing from another country' },
      ],
    },
    {
      title: { ka: 'სტრიმინგი', en: 'Streaming' },
      items: [
        { ka: 'ყველა პლატფორმაზე', en: 'To every platform' },
        { ka: 'Starlink-ით, ინტერნეტის გარეშეც', en: 'Over Starlink, even with no internet on site' },
        { ka: '5 ცალკეული სტრიმი ერთდროულად', en: '5 separate streams at once' },
      ],
    },
    {
      title: { ka: 'ადგილზე', en: 'On location' },
      items: [
        { ka: 'საველე სამუშაო', en: 'Field work' },
        { ka: 'EcoFlow კვება და გენერატორი', en: 'EcoFlow power and a generator' },
        { ka: 'გრიპი', en: 'Grip' },
        { ka: 'განათება და სცენა', en: 'Lighting and stage' },
      ],
    },
  ],
  fieldsTitle: { ka: 'სად ვმუშაობთ', en: 'Where we work' },
  fields: [
    { ka: 'სპორტი', en: 'Sports' },
    { ka: 'კონცერტები და შოუები', en: 'Live performances' },
    { ka: 'სემინარები', en: 'Seminars' },
    { ka: 'ექსტრემალური სპორტი', en: 'Action sports' },
    { ka: 'კორპორატიული ღონისძიებები', en: 'Corporate events' },
    { ka: 'ბექსთეიჯის ტრანსლაციები', en: 'Backstage streams' },
    { ka: 'პირდაპირი რეჟისურა სხვა ქვეყნიდან', en: 'Live directing from another country' },
  ],
  ctaTitle: { ka: 'დაგეგმეთ ტრანსლაცია', en: 'Plan your broadcast' },
} satisfies Record<string, unknown>;

export const projectYear = (p: Project) => p.date.slice(0, 4);
export const instagramUrl = (code: string) => `https://www.instagram.com/p/${code}/`;

const monthsKa = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'];
const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "15 April 2025" / "15 აპრილი, 2025" */
export const formatDate = (iso: string, lang: Locale) => {
  if (iso.length === 4) return iso;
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
// since: earliest video on the YouTube channel (2014). videos: count shown on youtube.com/user/MGIstudio (Dec 2026).
export const stats = { projects: projects.length, clients: clients.length, since: 2014, posts: 60 };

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
