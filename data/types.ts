/** Shapes shared by the English and Spanish content files. */

export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];

export type ProjectLink = { label: string; href: string };

/** A scannable point: bold lead-in title + running text. */
export type DetailPoint = { title: string; body: string };

export type Shot = {
  src: string;
  alt: string;
  /** "phone" renders a tall rounded frame; "browser" a wide one with a bar. */
  frame: "phone" | "browser";
  width: number;
  height: number;
};

export type Project = {
  /** URL segment for the detail page: /[lang]/work/[slug]. */
  slug: string;
  title: string;
  /** What kind of system it is, one line. */
  kind: string;
  /** Client/situation line, small and muted. */
  context: string;
  oneLiner: string;
  /** Short role line for the title block. */
  role: string;
  period: string;
  status: { label: string; live: boolean };
  metrics: { value: string; label: string }[];
  /** Problem and result for the home card; the solution is `oneLiner`. */
  brief: { problem: string; result: string };
  stack: string[];
  shots?: Shot[];
  /** Data-flow chips for systems with no public screenshots. */
  flow?: string[];
  links?: ProjectLink[];
  privateNote?: string;
  detail: {
    problem: string;
    role: string;
    decisions?: DetailPoint[];
    /** Role-focused alternative to `decisions` (employer products). */
    workOn?: DetailPoint[];
    tradeoffs?: DetailPoint[];
  };
};

export type OtherItem = {
  name: string;
  summary: string;
  href?: string;
  /** Short status shown instead of the link arrow, e.g. "In development". */
  note?: string;
};

export type Content = {
  lang: Lang;
  /** OpenGraph locale, e.g. "en_US". */
  locale: string;
  meta: { title: string; description: string };
  ui: {
    skip: string;
    nav: { services: string; work: string; process: string; other: string; skills: string; about: string; contact: string };
    cta: string;
    ctaSubject: string;
    switchLang: string;
    themeToLight: string;
    themeToDark: string;
    downloadCv: string;
    sheet: string;
    role: string;
    period: string;
    status: string;
    links: string;
    readCase: string;
    solution: string;
    result: string;
    backToWork: string;
    problem: string;
    myRole: string;
    workOn: string;
    decisions: string;
    tradeoffs: string;
    stack: string;
    flow: string;
    newTab: string;
    workIntro: string;
    otherIntro: string;
  };
  hero: {
    role: string;
    headline: string;
    lede: string;
    meta: { label: string; value: string }[];
    stats: { value: string; label: string }[];
  };
  services: { title: string; intro: string; items: { title: string; body: string }[] };
  process: { title: string; intro: string; steps: { title: string; body: string }[] };
  projects: Project[];
  otherWork: { title: string; items: OtherItem[] }[];
  skills: { title: string; skills: string[] }[];
  about: {
    body: string[];
    educationTitle: string;
    education: { title: string; org: string; detail?: string }[];
  };
  contact: { title: string; body: string };
};
