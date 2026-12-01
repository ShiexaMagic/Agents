/**
 * Page texts and settings. Facts from the Instagram overview (instagram-overview.md) and from the
 * client (venue address, email). Values marked PLACEHOLDER still need real data from the theatre.
 */
import { loc } from "./types";

const twoParas = (ka: string[], en: string[]) => loc(ka.join("\n\n"), en.join("\n\n"));

export const siteSettings = {
  address: loc("ვასილ პეტრიაშვილის ქ. 1, ღვინის ქარხანა N1, თბილისი", "1 Vasil Petriashvili St, Wine Factory N1, Tbilisi"),
  phone: "+995 32 200 00 00", // PLACEHOLDER
  email: "theatrecompanyharaki@gmail.com",
  notificationEmail: "theatrecompanyharaki@gmail.com",
  // PLACEHOLDER hours
  boxOffice: [
    { days: loc("სამშაბათი – პარასკევი", "Tuesday – Friday"), hours: loc("12:00 – 19:00", "12:00 – 19:00") },
    { days: loc("შაბათი – კვირა", "Saturday – Sunday"), hours: loc("11:00 – 20:00", "11:00 – 20:00") },
    { days: loc("ორშაბათი", "Monday"), hours: loc("დასვენება", "Closed") },
  ],
  boxOfficeNote: loc("ბილეთები — biletebi.ge-ზე.", "Tickets are sold on biletebi.ge."),
  social: [{ network: "instagram", url: "https://www.instagram.com/haraki___/" }],
  map: { lat: 41.7085983, lng: 44.7803588, zoom: 17 }, // Google Maps place "Haraki Theater"
  ticketsUrl: "https://biletebi.ge/haraki-theatre",
  showNotice: false,
  noticeText: loc(
    "წინასწარი ვერსია — ფოტოები, ტელეფონი და სალაროს საათები ჯერ დროებითია.",
    "Preview version — photos, phone number and box office hours are still placeholders.",
  ),
  // PLACEHOLDER shop settings — confirm with the theatre
  courierFee: 7,
  freeCourierFrom: 100,
  maxQuantityPerItem: 10,
  pickupInfo: loc(
    "გაიტანეთ თეატრიდან (ვასილ პეტრიაშვილის ქ. 1, ღვინის ქარხანა N1).",
    "Collect at the theatre (1 Vasil Petriashvili St, Wine Factory N1).",
  ),
  courierInfo: loc("კურიერით მიწოდება თბილისის ფარგლებში.", "Courier delivery within Tbilisi."),
  bank: { recipient: "Theatre Company Haraki", bankName: loc("საქართველოს ბანკი", "Bank of Georgia"), iban: "GE00BG0000000000000000" /* PLACEHOLDER */ },
};

export const seo = {
  siteName: loc("თეატრალური კომპანია ჰარაკი", "Theatre Company Haraki"),
  tagline: loc("დამოუკიდებელი თეატრი თბილისში", "Independent theatre in Tbilisi"),
  siteDescription: loc(
    "ჰარაკი — 2019 წელს დაარსებული დამოუკიდებელი თეატრალური კომპანია თბილისში, ღვინის ქარხანა N1-ში. სპექტაკლები, ღონისძიებები (OPUS, Screen Sounds, Projection 24), ჰარაკის სკოლა და მაღაზია.",
    "Haraki is an independent theatre company in Tbilisi, founded in 2019 and based at Wine Factory N1. Performances, events (OPUS, Screen Sounds, Projection 24), Haraki School and shop.",
  ),
  performances: {
    title: loc("სპექტაკლები", "Performances"),
    description: loc("ჰარაკის რეპერტუარი და არქივი: ჩატი, პათეტიკური მონოლოგები, იოკასტე, პერსეფონე, ბერსერკები და სხვა.", "Haraki's repertoire and archive: CHAT, Pathetic Monologues, Jocasta, Persephone, the Berserkers cycle and more."),
    intro: loc("ჰარაკის რეპერტუარი და არქივი. ბილეთები — biletebi.ge-ზე.", "Haraki's repertoire and archive. Tickets are sold on biletebi.ge."),
  },
  gallery: {
    title: loc("გალერეა — ფოტოები და ვიდეოები", "Gallery — photos & videos"),
    description: loc("კადრები ჰარაკის სპექტაკლებიდან და რეპეტიციებიდან.", "Moments from Haraki performances and rehearsals."),
    intro: loc("ფოტოები მალე დაემატება.", "Photos will be added soon."),
  },
  contact: {
    title: loc("კონტაქტი", "Contact"),
    description: loc("ჰარაკის მისამართი და კონტაქტი — ღვინის ქარხანა N1, თბილისი.", "Haraki's address and contact details — Wine Factory N1, Tbilisi."),
    intro: loc("გაქვთ შეკითხვა ბილეთებზე, სკოლაზე ან თანამშრომლობაზე? მოგვწერეთ.", "Questions about tickets, the school or working together? Write to us."),
  },
  shop: {
    title: loc("მაღაზია", "Shop"),
    description: loc("ჟურნალი De:nostalgia და ჰარაკის გამოცემები.", "The De:nostalgia magazine and Haraki's publications."),
    intro: loc("ჟურნალი De:nostalgia, პიესები და წიგნები.", "The De:nostalgia magazine, plays and books."),
  },
};

export const homePage = {
  hero: {
    eyebrow: loc("თბილისი · 2019 წლიდან", "Tbilisi · since 2019"),
    title: loc("დამოუკიდებელი თეატრალური კომპანია", "Independent theatre company"),
    text: loc(
      "„ჰარაკი“ ძველი ქართული სიტყვაა და ზეპირად გადმოცემულ სამაგალითო ამბავს ნიშნავს. 2019 წლიდან ვქმნით სპექტაკლებს ღვინის ქარხანა N1-ში და ვმოგზაურობთ ედინბურგიდან მიუნხენამდე.",
      "“Haraki” is an old Georgian word for an exemplary story passed down orally. Since 2019 we have been making theatre at Wine Factory N1 and touring from Edinburgh to Munich.",
    ),
    primaryCta: loc("იხილე რეპერტუარი", "See the repertoire"),
    secondaryCta: loc("ღონისძიებები", "Events"),
  },
  sections: {
    repertoireEyebrow: loc("აფიშა", "Playbill"),
    repertoireTitle: loc("რეპერტუარში", "In repertoire"),
    principlesLabel: loc("ჩვენი სამუშაო პრინციპები", "Our working principles"),
    principlesText: loc("კვლევა. თანამშრომლობა. ექსპერიმენტი.", "Research. Collaboration. Experimentation."),
    stats: [
      { value: "2019", label: loc("დაარსდა", "founded") },
      { value: "15+", label: loc("სპექტაკლი", "productions") },
      { value: "3", label: loc("ტური საზღვარგარეთ: ედინბურგი, მიუნხენი, ანტვერპენი", "tours abroad: Edinburgh, Munich, Antwerp") },
    ],
  },
  bottom: {
    schoolEyebrow: loc("ჰარაკის სკოლა", "Haraki School"),
    schoolTitle: loc("თავისუფალი აკადემია ახალგაზრდა თეატრალებისთვის", "A free academy for young theatre practitioners"),
    schoolText: loc(
      "ერთწლიანი პროგრამა ორი კურსით: სამსახიობო (სანდრო კალანდაძე) და საავტორო (გიორგი ჯამბურია). სწავლა სექტემბერში იწყება.",
      "A one-year programme with two courses: acting (Sandro Kalandadze) and authorship (Giorgi Jamburia). Classes start in September.",
    ),
    schoolCta: loc("სკოლის შესახებ", "About the school"),
    ctaTitle: loc("გნახავთ დარბაზში", "See you in the auditorium"),
    ctaText: loc("ბილეთები ყველა სპექტაკლზე იყიდება biletebi.ge-ზე.", "Tickets for all productions are sold on biletebi.ge."),
    ctaPrimary: loc("ბილეთები", "Tickets"),
    ctaSecondary: loc("დაგვიკავშირდით", "Contact us"),
  },
  seo: {
    title: loc("ჰარაკი (Haraki) — დამოუკიდებელი თეატრი თბილისში", "Haraki (ჰარაკი) — independent theatre company in Tbilisi"),
    description: loc(
      "ჰარაკი (Haraki) — დამოუკიდებელი თეატრალური კომპანია თბილისში, ღვინის ქარხანა N1-ში. სპექტაკლები, ბილეთები, ღონისძიებები და ჰარაკის სკოლა.",
      "Haraki (ჰარაკი) — an independent theatre company at Wine Factory N1, Tbilisi. Performances, tickets, events and Haraki School.",
    ),
  },
};

export const aboutPage = {
  intro: loc("დამოუკიდებელი თეატრალური კომპანია, დაარსებული 2019 წლის 2 აპრილს.", "An independent theatre company founded on 2 April 2019."),
  history: twoParas(
    [
      "ჰარაკი დამოუკიდებელი თეატრალური კომპანიაა, რომელიც 2019 წლის 2 აპრილს დააარსეს სამხატვრო ხელმძღვანელმა სანდრო კალანდაძემ და დრამატურგმა მარიამ მეგვინიტემ, რომელიც თეატრის დირექტორია.",
      "„ჰარაკი“ ძველი ქართული სიტყვაა — ზეპირად გადმოცემული სამაგალითო ამბავი. კომპანიის პირველი სპექტაკლი, ჯემალ ქარჩხაძის „მდგმური“, 2019 წელს ქარხანა MAUDI-ში დაიდგა.",
      "2021 წლის 15 მაისს ჰარაკიმ საკუთარი სივრცე გახსნა ღვინის ქარხანა N1-ში — გახსნას ჟურნალ De:nostalgia-ს პრეზენტაციაც დაემთხვა. მას შემდეგ აქ იდგმება სპექტაკლები და იმართება კონცერტები, OPUS-ის კლასიკური მუსიკის საღამოები, კინოჩვენებები და კითხვები.",
      "ჰარაკის სპექტაკლები ნაჩვენებია ედინბურგის ფრინჯ-ფესტივალზე, მიუნხენის Residenztheater-ში, ანტვერპენში (Europalia) და თბილისის საერთაშორისო თეატრალურ ფესტივალზე.",
    ],
    [
      "Haraki is an independent theatre company founded on 2 April 2019 by artistic director Sandro Kalandadze and playwright Mariam Megvinyte, who is the theatre's director.",
      "“Haraki” is an old Georgian word for an exemplary story passed down orally. The company's first play, Jemal Karchkhadze's “The Tenant”, was performed at the MAUDI factory in 2019.",
      "On 15 May 2021 Haraki opened its own space at Wine Factory N1, together with a presentation of De:nostalgia magazine. Since then the space has hosted performances, concerts, the OPUS classical music evenings, film screenings and readings.",
      "Haraki's productions have been shown at the Edinburgh Fringe, the Residenztheater in Munich, Europalia in Antwerp and the Tbilisi International Festival of Theatre.",
    ],
  ),
  milestones: [
    { year: "2019", text: loc("2 აპრილი — კომპანიის დაარსება; პირველი სპექტაკლი „მდგმური“ ქარხანა MAUDI-ში", "2 April — the company is founded; first play “The Tenant” at the MAUDI factory") },
    { year: "2021", text: loc("15 მაისი — საკუთარი სივრცე ღვინის ქარხანა N1-ში; „სამი დის“ პრემიერა", "15 May — own space at Wine Factory N1; premiere of “Three Sisters”") },
    { year: "2022", text: loc("„სამი დის“ უფასო ტური რუსთავში, ოზურგეთსა და ბათუმში; „ბერსერკები I: მისია“", "Free “Three Sisters” tour to Rustavi, Ozurgeti and Batumi; “Berserkers I: The Mission”") },
    { year: "2023", text: loc("„ბრუნტეტი: დაბრუნება“, Europalia ანტვერპენში, „პათეტიკური მონოლოგების“ პრემიერა", "“Brunteti – The Return”, Europalia in Antwerp, premiere of “Pathetic Monologues”") },
    { year: "2024", text: loc("„ჰა“ და „ჰამლეტის“ პრემიერები", "Premieres of “HA” and “Hamlet”") },
    { year: "2025", text: loc("„ჰა“ ედინბურგის ფრინჯზე; „იოკასტე: ნედლი მასალა“ და „პერსეფონე“", "“HA” at the Edinburgh Fringe; “Jocasta: Raw Material” and “Persephone”") },
    { year: "2026", text: loc("„იოკასტე“ მიუნხენის Residenztheater-ში; ჰარაკის სკოლა; „ჩატის“ პრემიერა", "“Jocasta” at Munich's Residenztheater; Haraki School; premiere of “CHAT”") },
  ],
  mission: loc(
    "ჩვენი სამუშაო პრინციპებია კვლევა, თანამშრომლობა და ექსპერიმენტი. რეპერტუარი თანამედროვე საზოგადოების პრობლემებს იკვლევს.",
    "Our working principles are research, collaboration and experimentation. Our repertoire explores the problems of contemporary society.",
  ),
  tours: [
    loc("ედინბურგის ფრინჯ-ფესტივალი, 2025 — „ჰა“, 14 ჩვენება", "Edinburgh Fringe 2025 — “HA”, 14 shows"),
    loc("მიუნხენი, Residenztheater, ივნისი 2026 — „იოკასტე: ნედლი მასალა“ ხსნიდა ფესტივალ WELT/BÜHNE-ს", "Munich, Residenztheater, June 2026 — “Jocasta: Raw Material” opened the WELT/BÜHNE festival"),
    loc("Europalia, ანტვერპენი, დეკემბერი 2023; დრამატურგიის რეზიდენცია", "Europalia, Antwerp, December 2023; dramaturgy residency"),
    loc("თბილისის საერთაშორისო თეატრალური ფესტივალი — 2022, 2023, 2026", "Tbilisi International Festival of Theatre — 2022, 2023, 2026"),
  ],
  awards: [
    loc("„თავისუფალი“ — წლის საუკეთესო სპექტაკლი: „ბერსერკები I: მისია“", "“Tavisupali” best play of the year: “Berserkers I: The Mission”"),
    loc("„თავისუფალი“ — ბექა ხაჩიძე და ნატალია გაბისონია", "“Tavisupali” award to Beka Khachidze and Natalia Gabisonia"),
    loc("„თავისუფალი“ — საუკეთესო მსახიობი მათე ხიდეშელი; ორგანიზატორების რჩეული — თამარა ჩუმაშვილი", "“Tavisupali” best actor Mate Khidesheli; organisers' choice Tamara Chumashvili"),
    loc("წინანდლის პრემია — ნატალია გაბისონია", "Tsinandali Award to Natalia Gabisonia"),
    loc("მარიამ მეგვინიტე — Residenztheater-ის დრამატურგიის რეზიდენტი", "Mariam Megvinyte — dramaturgy resident at the Residenztheater"),
  ],
  seo: {
    title: loc("ჩვენ შესახებ", "About us"),
    description: loc("ჰარაკის ისტორია, დამფუძნებლები, დასი, ტურები და ჯილდოები.", "Haraki's story, founders, ensemble, tours and awards."),
  },
};

export const schoolPage = {
  intro: loc(
    "ჰარაკის სკოლა — ერთწლიანი პროგრამა, „თავისუფალი აკადემია“ ახალგაზრდა თეატრალებისთვის. ორი კურსი: სამსახიობო (სანდრო კალანდაძე) და საავტორო (გიორგი ჯამბურია). სწავლა სექტემბერში იწყება.",
    "Haraki School is a one-year programme — a “free academy” for young theatre practitioners. Two courses: acting (Sandro Kalandadze) and authorship (Giorgi Jamburia). Classes start in September.",
  ),
  applicationsOpen: false,
  applicationsNote: loc(
    "2026 წლის მიღება 15 ივლისს დასრულდა. შემდეგი მიღების შესახებ ინფორმაცია Instagram-ზე (@haraki___) გამოქვეყნდება; განაცხადები იგზავნება ელფოსტაზე.",
    "Applications for 2026 closed on 15 July. The next intake will be announced on Instagram (@haraki___); applications are sent by email.",
  ),
  seo: {
    title: loc("ჰარაკის სკოლა", "Haraki School"),
    description: loc("ერთწლიანი „თავისუფალი აკადემია“ ახალგაზრდა თეატრალებისთვის: სამსახიობო და საავტორო კურსები.", "A one-year “free academy” for young theatre practitioners: acting and authorship courses."),
  },
};

export const eventsPage = {
  title: loc("ღონისძიებები", "Events"),
  intro: loc(
    "კონცერტები, კლასიკური მუსიკის საღამოები, კინოჩვენებები და კითხვები ღვინის ქარხანა N1-ში.",
    "Concerts, classical music evenings, film screenings and readings at Wine Factory N1.",
  ),
  series: [
    {
      key: "opus",
      title: loc("OPUS", "OPUS"),
      text: loc(
        "კლასიკური მუსიკის საღამოები. OPUS მუსიკოსების სახლებში გამართული კონცერტებით დაიწყო და ახლა ყოველი თვის ბოლო კვირას იმართება.",
        "Classical music evenings. OPUS began as concerts in musicians' homes and now takes place on the last Sunday of each month.",
      ),
    },
    {
      key: "screen-sounds",
      title: loc("Screen Sounds", "Screen Sounds"),
      text: loc(
        "თანამედროვე მუნჯი კინო ცოცხალი ექსპერიმენტული მუსიკით — ჰარაკის რეზიდენტი პლატფორმა 2026/27 სეზონში.",
        "Contemporary silent cinema with live experimental music — Haraki's resident platform for the 2026/27 season.",
      ),
    },
    {
      key: "projection-24",
      title: loc("კინოკლუბი Projection 24", "Projection 24 film club"),
      text: loc("ფილმების ჩვენებები და შეხვედრები სტუმრებთან.", "Film screenings and talks with guests."),
      price: loc("10 ₾ / სტუდენტებისა და მოსწავლეებისთვის 5 ₾", "10 ₾ / 5 ₾ for students and pupils"),
    },
  ],
  seo: {
    title: loc("ღონისძიებები", "Events"),
    description: loc("OPUS, Screen Sounds, კინოკლუბი Projection 24, კონცერტები და კითხვები ჰარაკიში.", "OPUS, Screen Sounds, the Projection 24 film club, concerts and readings at Haraki."),
  },
};
