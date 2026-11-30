import { cookies } from "next/headers";
import { LANG_COOKIE, type Lang } from "./i18n";

/** Reads the visitor's language from the cookie set by the language toggle. */
export async function getLang(): Promise<Lang> {
  const v = (await cookies()).get(LANG_COOKIE)?.value;
  return v === "id" ? "id" : "en";
}
