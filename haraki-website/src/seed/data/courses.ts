/**
 * THEATRE SCHOOL COURSES
 * ----------------------
 * PLACEHOLDER data — the theatre will provide the real courses, schedules, teachers and prices.
 * The `slug` is also the value sent by the enrollment form, so keep it stable once live.
 */
import type { Course } from "./types";

export const courses: Course[] = [
  {
    slug: "little-actors",
    name: { ka: "პატარა მსახიობები", en: "Little Actors" },
    ageGroup: { ka: "6–9 წელი", en: "Ages 6–9" },
    schedule: { ka: "შაბათი, კვირა · 11:00–12:30", en: "Sat & Sun · 11:00–12:30" },
    teacher: { ka: "დაზუსტდება (დროებითი)", en: "TBA (placeholder)" },
    priceMonthly: 120,
    description: {
      ka: "სანიმუშო ტექსტი: თეატრალური თამაშები, ფანტაზიის განვითარება, რიტმი და მოძრაობა. სეზონის ბოლოს — პატარა სპექტაკლი მშობლებისთვის.",
      en: "Placeholder text: theatre games, imagination, rhythm and movement. At the end of the season — a small performance for parents.",
    },
    image: {
      src: "/images/courses/little-actors.svg",
      alt: { ka: "ბავშვები თეატრალურ მეცადინეობაზე (დროებითი სურათი)", en: "Children in a drama class (placeholder image)" },
      width: 800,
      height: 600,
    },
  },
  {
    slug: "teen-studio",
    name: { ka: "მოზარდთა სტუდია", en: "Teen Studio" },
    ageGroup: { ka: "10–15 წელი", en: "Ages 10–15" },
    schedule: { ka: "სამშაბათი, ხუთშაბათი · 16:00–17:30", en: "Tue & Thu · 16:00–17:30" },
    teacher: { ka: "დაზუსტდება (დროებითი)", en: "TBA (placeholder)" },
    priceMonthly: 150,
    description: {
      ka: "სანიმუშო ტექსტი: სამსახიობო ოსტატობის საფუძვლები, ეტიუდები, სცენური მეტყველება და გუნდური მუშაობა.",
      en: "Placeholder text: acting fundamentals, études, stage speech and ensemble work.",
    },
    image: {
      src: "/images/courses/teen-studio.svg",
      alt: { ka: "მოზარდები რეპეტიციაზე (დროებითი სურათი)", en: "Teenagers at a rehearsal (placeholder image)" },
      width: 800,
      height: 600,
    },
  },
  {
    slug: "acting-intensive",
    name: { ka: "სამსახიობო ინტენსივი", en: "Acting Intensive" },
    ageGroup: { ka: "16–19 წელი", en: "Ages 16–19" },
    schedule: { ka: "ორშაბათი, ოთხშაბათი, პარასკევი · 18:00–20:00", en: "Mon, Wed & Fri · 18:00–20:00" },
    teacher: { ka: "დაზუსტდება (დროებითი)", en: "TBA (placeholder)" },
    priceMonthly: 200,
    description: {
      ka: "სანიმუშო ტექსტი: მომზადება თეატრალურ უნივერსიტეტში მისაღები გამოცდებისთვის — მონოლოგი, იგავ-არაკი, ლექსი და სცენური მოძრაობა.",
      en: "Placeholder text: preparation for drama university auditions — monologue, fable, poetry and stage movement.",
    },
    image: {
      src: "/images/courses/acting-intensive.svg",
      alt: { ka: "სტუდენტი მონოლოგს ასრულებს (დროებითი სურათი)", en: "A student performing a monologue (placeholder image)" },
      width: 800,
      height: 600,
    },
  },
  {
    slug: "adult-workshop",
    name: { ka: "სახელოსნო მოზრდილთათვის", en: "Adult Workshop" },
    ageGroup: { ka: "18+", en: "Adults 18+" },
    schedule: { ka: "ოთხშაბათი · 19:30–21:30", en: "Wednesday · 19:30–21:30" },
    teacher: { ka: "დაზუსტდება (დროებითი)", en: "TBA (placeholder)" },
    priceMonthly: 180,
    description: {
      ka: "სანიმუშო ტექსტი: იმპროვიზაცია, საჯარო გამოსვლა და სამსახიობო ტექნიკა მათთვის, ვისაც ყოველთვის სურდა სცენაზე დგომა.",
      en: "Placeholder text: improvisation, public speaking and acting technique for anyone who has always wanted to be on stage.",
    },
    image: {
      src: "/images/courses/adult-workshop.svg",
      alt: { ka: "მოზრდილები იმპროვიზაციის სახელოსნოში (დროებითი სურათი)", en: "Adults in an improvisation workshop (placeholder image)" },
      width: 800,
      height: 600,
    },
  },
];
