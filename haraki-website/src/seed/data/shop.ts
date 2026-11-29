/**
 * SHOP SETTINGS & TEXTS — delivery prices, payment instructions, page texts.
 * PLACEHOLDER values — confirm prices, bank details and texts with the theatre.
 */
import type { Localized } from "./types";

export const shopSettings = {
  /** Courier delivery inside Tbilisi, GEL. */
  courierFee: 7,
  /** Orders at or above this subtotal get free courier delivery (GEL). Set to 0 to disable. */
  freeCourierFrom: 100,
  /** Max units of one product per order. */
  maxQuantityPerItem: 10,
  pickupInfo: {
    ka: "გაიტანეთ თეატრის სალაროდან (ვასილ პეტრიაშვილის ქ. 1, ღვინის ქარხანა N1) სამუშაო საათებში.",
    en: "Collect at the theatre box office (1 Vasil Petriashvili St, Wine Factory N1) during opening hours.",
  } satisfies Localized,
  courierInfo: {
    ka: "კურიერით მიწოდება თბილისის ფარგლებში 1–3 სამუშაო დღეში.",
    en: "Courier delivery within Tbilisi in 1–3 working days.",
  } satisfies Localized,
  /** PLACEHOLDER bank details shown for bank-transfer orders. */
  bankTransfer: {
    recipient: "Theatre Company Haraki",
    bank: { ka: "საქართველოს ბანკი", en: "Bank of Georgia" } satisfies Localized,
    iban: "GE00BG0000000000000000",
  },
};

export const shopPage = {
  meta: {
    title: { ka: "მაღაზია — წიგნები და აფიშები", en: "Shop — books & posters" },
    description: {
      ka: "ჰარაკის გამოცემები, პიესები და სპექტაკლების აფიშები. გატანა თეატრიდან ან კურიერით თბილისში.",
      en: "Haraki publications, plays and production posters. Pick up at the theatre or courier delivery in Tbilisi.",
    },
  },
  intro: {
    ka: "წიგნები, პიესები და შეზღუდული ტირაჟის აფიშები — ყოველი შენაძენი თეატრს ახალი სპექტაკლების შექმნაში ეხმარება.",
    en: "Books, plays and limited-run posters — every purchase helps the theatre create new productions.",
  },
};
