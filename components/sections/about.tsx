import { Section } from "@/components/section";

const education = [
  {
    title: "Certified Tech Developer",
    org: "Digital House",
    detail: "2023–2025 · Intensive full-stack software development program.",
  },
  {
    title:
      "BSc in IT Management (Licenciatura en Gestión de Tecnología Informática)",
    org: "Universidad Abierta Interamericana (UAI)",
    detail:
      "In progress, 2025–2028 · Coursework includes OOP and software fundamentals (Java, C, C#).",
  },
  {
    title: "English — C1",
    org: "Cambridge CAE",
  },
];

export function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-2xl leading-relaxed">
        I&apos;m a developer based in Argentina, focused on backend and system
        integration. I like owning features end to end — from the data model to
        what the user sees — and I&apos;m at my best on problems where systems
        have to stay reliable under real-world constraints: legacy
        integrations, distributed workflows, dirty data. I work remotely with
        teams across the Americas and Europe.
      </p>
      <h3 className="mt-10 font-medium">Education</h3>
      <ul className="mt-4 space-y-4">
        {education.map((item) => (
          <li key={item.title} className="border-l-2 border-edge pl-4">
            <p className="font-medium">{item.title}</p>
            <p className="text-sm text-muted">
              {item.org}
              {item.detail && <> · {item.detail}</>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
