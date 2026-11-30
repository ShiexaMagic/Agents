/** Haraki School — from the Instagram posts. Price, age group and schedule are not given, so they are left empty. */
import { loc, type Localized } from "./types";

export type SeedCourse = { slug: string; name: Localized; schedule?: Localized; teacherKey: string; description: Localized };

export const courses: SeedCourse[] = [
  {
    slug: "acting",
    name: loc("სამსახიობო კურსი", "Acting course"),
    schedule: loc("სწავლა იწყება სექტემბერში", "Starts in September"),
    teacherKey: "kalandadze",
    description: loc(
      "ჰარაკის სკოლის ერთწლიანი პროგრამის ნაწილი ახალგაზრდა თეატრალებისთვის. კურსს სანდრო კალანდაძე ხელმძღვანელობს.",
      "Part of Haraki School's one-year programme for young theatre practitioners. Led by Sandro Kalandadze.",
    ),
  },
  {
    slug: "authorship",
    name: loc("საავტორო კურსი", "Authorship course"),
    schedule: loc("სწავლა იწყება სექტემბერში", "Starts in September"),
    teacherKey: "jamburia",
    description: loc(
      "ჰარაკის სკოლის ერთწლიანი პროგრამის ნაწილი ახალგაზრდა თეატრალებისთვის. კურსს გიორგი ჯამბურია ხელმძღვანელობს.",
      "Part of Haraki School's one-year programme for young theatre practitioners. Led by Giorgi Jamburia.",
    ),
  },
];
