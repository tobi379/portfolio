import { en } from "./en";
import { es } from "./es";
import { langs, type Content, type Lang } from "./types";

const content: Record<Lang, Content> = { en, es };

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

export function getContent(lang: Lang): Content {
  return content[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "es" : "en";
}

export { langs };
export type { Lang };
