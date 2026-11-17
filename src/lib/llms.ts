import {
  blogPosts,
  caseStudies,
  experience,
  profile,
  projects,
  skillIconsKeywords,
  testimonials,
} from "./constants";
import { skillShortTitle } from "./utils";

// Plain-text (Markdown) version of the portfolio, served at /llms.txt so AI
// assistants (the "Ask ChatGPT" / "Ask Claude" buttons) can read it without
// the page's markup. Built from the same data as the page, so it can't drift.
// Keep it factual: no instructions aimed at the assistant.

const stripHtml = (html: string) =>
  html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

// `origin` is the domain the file was requested on, e.g. "https://example.com".
export function buildLlmsTxt(origin: string): string {
  const out: string[] = [];
  const add = (...lines: string[]) => out.push(...lines);

  add(`# ${profile.name}`, "");
  add(`> ${profile.tagline} in ${profile.location}.`, "");
  add(
    `Plain-text version of the portfolio at ${origin}, generated from the same data as the page.`,
    ""
  );

  add("## Links", "");
  if (profile.resume) add(`- Resume (PDF): ${origin}${profile.resume.href}`);
  for (const link of profile.links) add(`- ${link.label}: ${link.href}`);
  if (profile.email) add(`- Email: ${profile.email.address}`);
  if (profile.phone) add(`- Phone: ${profile.phone}`);
  if (profile.whatsapp) add(`- WhatsApp: +${profile.whatsapp.number}`);
  add("");

  add("## Experience", "");
  for (const job of experience) {
    add(`### ${job.company}${job.companyNote ? ` (${job.companyNote})` : ""}`, "");
    for (const role of job.roles) {
      const type = role.employmentType ? `, ${role.employmentType.toLowerCase()}` : "";
      add(`- ${role.title}${type}, ${role.dates}.${role.note ? ` ${role.note}` : ""}`);
    }
    add("");
    if (job.stack?.length) {
      add(`Tech used: ${job.stack.map((s) => s.title).join(", ")}.`, "");
    }
    add("Work:", "");
    for (const h of job.highlights) {
      add(`- ${h.text}${h.link ? ` (${h.link.label}: ${h.link.href}).` : ""}`);
    }
    add("");
  }

  const realTestimonials = testimonials.filter((t) => !t.isPlaceholder);
  if (realTestimonials.length > 0) {
    add("## What people he has worked with say", "");
    add("Quoted from their messages, without rewording.", "");
    for (const t of realTestimonials) {
      const via = t.source ? ` (via ${t.source})` : "";
      add(`### ${t.name}, ${t.role} at ${t.company}${via}`, "");
      if (t.context) add(`Context, in Charan's words: ${t.context}.`, "");
      for (const message of t.messages) add(`> ${message}`, ">");
      out.pop(); // drop the trailing ">" spacer
      add("");
    }
  }

  add("## Problems he has solved (in his own words)", "");
  for (const study of caseStudies) {
    add(`### ${study.title}`, "", `${study.context}`, "");
    add(`Problem: ${study.problem}`, "");
    add(`What made it tricky: ${study.challenge}`, "");
    add("What he did:", "");
    for (const step of study.approach) add(`- ${step}`);
    add("", `Result: ${study.result}`, "");
    if (study.link && !study.link.href.startsWith("#")) {
      add(`More: ${study.link.href}`, "");
    }
  }

  add("## Skills", "");
  add(Object.values(skillIconsKeywords).map((s) => s.title).join(", ") + ".", "");

  if (blogPosts.length > 0) {
    add("## Writing", "");
    for (const post of blogPosts) add(`- ${post.title} (${post.date}): ${post.href}`);
    add("");
  }

  add("## Projects", "");
  for (const project of projects) {
    const about = stripHtml(project.about);
    let head = stripHtml(project.title) + (about ? `: ${about}` : "");
    if (!/[.!?]$/.test(head)) head += ".";
    const stack = project.stack.map(skillShortTitle).join(", ");
    add(
      `- ${head} Stack: ${stack}. Live: ${project.liveLink}. Code: ${project.codeLink}.`
    );
  }
  add("");

  return out.join("\n");
}
