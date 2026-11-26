"use client";
import {
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ComponentType, useEffect, useState } from "react";
import {
  askAiPrompt,
  askAiQuestion,
  profile,
  siteUrl,
} from "../lib/constants";
import {
  chatgptLink,
  claudeLink,
  emailLink,
  whatsappLink,
} from "../lib/links";
import { ProfileLink } from "../lib/types";
import {
  ClaudeIcon,
  IconProps,
  LeetCodeIcon,
  OpenAIIcon,
  WhatsAppGlyph,
  XIcon,
} from "./icons";
import { iconPill, mutedText, outlinePill, solidPill } from "./styles";

const linkIcons: Record<ProfileLink["kind"], ComponentType<IconProps>> = {
  github: Github,
  linkedin: Linkedin,
  leetcode: LeetCodeIcon,
  x: XIcon,
  whatsapp: WhatsAppGlyph,
  phone: Phone,
  email: Mail,
};

// The domain the visitor is on (so the "Ask AI" prompt follows a custom
// domain without code changes). The page is pre-rendered without a request,
// so the first render uses siteUrl and swaps after mount.
function useSiteOrigin() {
  const [origin, setOrigin] = useState(siteUrl);
  useEffect(() => setOrigin(window.location.origin), []);
  return origin;
}

export function Hero() {
  const prompt = askAiPrompt(useSiteOrigin());
  const links: ProfileLink[] = [...profile.links];
  if (profile.whatsapp) {
    links.push({
      kind: "whatsapp",
      label: "WhatsApp",
      href: whatsappLink(profile.whatsapp),
    });
  }
  if (profile.phone) {
    // One tap on a phone opens the dialler; on a computer it depends on
    // what's set up to handle calls (e.g. FaceTime, Phone Link, Teams).
    links.push({ kind: "phone", label: "Call", href: `tel:${profile.phone}` });
  }
  if (profile.email) {
    links.push({ kind: "email", label: "Email", href: emailLink(profile.email) });
  }

  return (
    <header
      id="intro"
      className="flex flex-col items-center pt-20 text-center sm:pt-28"
    >
      <p className={`font-mono text-sm sm:text-base ${mutedText}`}>
        {"Hello there! I'm"}
      </p>
      <h1 className="mt-3 text-4xl tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p
        className={`mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 ${mutedText}`}
      >
        <span>{profile.tagline}</span>
        {/* Hidden on phones, where the two parts wrap onto separate lines */}
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin aria-hidden className="h-4 w-4" />
          {profile.location}
        </span>
      </p>

      <div className="mt-8 flex flex-col items-center gap-4">
        {profile.resume && (
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {/* Opens the PDF in the browser's built-in viewer */}
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className={solidPill}
            >
              <FileText aria-hidden className="h-4 w-4" />
              View resume
            </a>
            {/* `download` only works for same-origin files like public/ */}
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className={outlinePill}
            >
              <Download aria-hidden className="h-4 w-4" />
              Download
            </a>
          </div>
        )}

        {/* Phones: one row of icons. Tablets: the labelled pills (~790px for
            all seven) can't fit on one row, so the width cap splits them 4 + 3
            instead of leaving Email alone on a second row. lg and up: one row. */}
        <ul className="flex flex-wrap justify-center gap-1.5 sm:max-w-xl sm:gap-3 lg:max-w-none">
          {links.map((link) => {
            const Icon = linkIcons[link.kind];
            // mailto: and tel: hand off to an app, so no new tab for those
            const opensNewTab = link.kind !== "email" && link.kind !== "phone";
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(opensNewTab && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className={iconPill}
                >
                  <Icon aria-hidden className="h-5 w-5 sm:h-4 sm:w-4" />
                  <span className="sr-only sm:not-sr-only">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Opens the visitor's own assistant with a prompt about this site
            (askAiPrompt in constants.ts; plain-text version at /llms.txt).
            Label wording is Charan's; the hover title shows the exact question. */}
        <div className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
          <p id="ask-ai-question" className={`text-sm ${mutedText}`}>
            <span className="text-zinc-900 dark:text-zinc-100">Why hire me?</span>{" "}
            Ask your AI
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <a
              href={chatgptLink(prompt)}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="ask-ai-question"
              title={`Opens ChatGPT and asks: ${askAiQuestion}`}
              className={outlinePill}
            >
              <OpenAIIcon aria-hidden className="h-4 w-4" />
              Ask ChatGPT
            </a>
            <a
              href={claudeLink(prompt)}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="ask-ai-question"
              title={`Opens Claude and asks: ${askAiQuestion}`}
              className={outlinePill}
            >
              <ClaudeIcon aria-hidden className="h-4 w-4" />
              Ask Claude
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
