import { notFound } from "next/navigation";

/** Any unknown /ka/... or /en/... URL renders the localized 404 page. */
export default function CatchAll() {
  notFound();
}
