import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export function GET() {
  const links = Object.values(DATA.contact.social)
    .filter((s) => s.url.startsWith("http"))
    .map((s) => `- [${s.name}](${s.url})`);

  const body = [
    `# ${DATA.name}`,
    `> ${DATA.description}`,
    DATA.summary,
    "## Work",
    ...DATA.work.map(
      (w) => `- ${w.title} at [${w.company}](${w.href}), ${w.start} to ${w.end ?? "present"}`,
    ),
    "## Projects",
    ...DATA.projects.map((p) => `- [${p.title}](${p.href}): ${p.description}`),
    "## Open source contributions",
    ...DATA.openSource.map((o) => `- [${o.repo}](${o.href}): ${o.description}`),
    "## Skills",
    DATA.skills.map((s) => s.name).join(", "),
    "## Links",
    `- [Website](${DATA.url})`,
    ...links,
    `- [Book a call](${DATA.calUrl})`,
  ].join("\n\n");

  return new Response(body + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
