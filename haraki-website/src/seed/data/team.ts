/** Team — names and roles from the Instagram posts (instagram-overview.md). No bios, no photos yet. */
import { P } from "./people";
import { loc, type Localized } from "./types";

export type Group = "founders" | "ensemble" | "guest-directors" | "creative" | "teachers";
export type SeedMember = { key: string; name: Localized; role: Localized; groups: Group[] };

const actor = loc("მსახიობი", "Actor");
const a = (key: keyof typeof P, extra: Group[] = []): SeedMember => ({ key, name: P[key], role: actor, groups: ["ensemble", ...extra] });

export const team: SeedMember[] = [
  // Founders
  { key: "kalandadze", name: P.kalandadze, role: loc("დამფუძნებელი, სამხატვრო ხელმძღვანელი", "Co-founder, artistic director"), groups: ["founders", "teachers"] },
  { key: "megvinyte", name: P.megvinyte, role: loc("დამფუძნებელი, დრამატურგი, თეატრის დირექტორი", "Co-founder, playwright, director of the theatre"), groups: ["founders"] },
  // Guest directors
  { key: "jamburia", name: P.jamburia, role: loc("რეჟისორი — ციკლი „ბერსერკები“ (@pa.laboratory)", "Director — the Berserkers cycle (@pa.laboratory)"), groups: ["guest-directors", "teachers"] },
  { key: "korkashvili", name: P.korkashvili, role: loc("რეჟისორი — „პათეტიკური მონოლოგები“, „ჩატი“", "Director — Pathetic Monologues, CHAT"), groups: ["guest-directors"] },
  { key: "chanturaia", name: P.chanturaia, role: loc("ავტორი და რეჟისორი — „პერსეფონე“; მსახიობი", "Author & director — Persephone; actor"), groups: ["guest-directors", "ensemble"] },
  // Regular creative team
  { key: "okhikiani", name: P.okhikiani, role: loc("სცენოგრაფი", "Scenographer"), groups: ["creative"] },
  { key: "zakareishvili", name: P.zakareishvili, role: loc("კომპოზიტორი", "Composer"), groups: ["creative"] },
  { key: "khorbaladze", name: P.khorbaladze, role: loc("კომპოზიტორი", "Composer"), groups: ["creative"] },
  { key: "arganashvili", name: P.arganashvili, role: loc("განათება", "Lighting"), groups: ["creative"] },
  { key: "padiurashvili", name: P.padiurashvili, role: loc("ხმა", "Sound"), groups: ["creative"] },
  { key: "khidasheli", name: P.khidasheli, role: loc("ვიდეოპროექცია", "Video projection"), groups: ["creative"] },
  // Ensemble — everyone appearing in the casts
  a("gabisonia"),
  a("makharadze"),
  a("khachidze"),
  a("iashvili"),
  a("enukidze"),
  a("nikolashvili"),
  a("razmadze"),
  a("gvimradze"),
  a("lashkhi"),
  a("khidesheli"),
  a("rekhviashviliTemo"),
  a("tarkhnishvili"),
  a("maisashvili"),
  a("giorganashvili"),
  a("rekhviashviliGigi"),
  a("sirbilashvili"),
  a("mirianashvili"),
  a("tsereteli"),
  a("chkhikvadze"),
  a("tediashvili"),
  a("devdariani"),
  a("chumashvili"),
  a("tatishvili"),
  a("kartozia"),
  a("baratashvili"),
  a("japaridze"),
  a("sharvashidze"),
  a("kavrelishvili"),
];
