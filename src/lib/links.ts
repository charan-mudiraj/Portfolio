import { Profile } from "./types";

// wa.me opens the chat in the WhatsApp app on phones; on desktop it offers
// the desktop app or WhatsApp Web. The message is pre-filled, not sent.
export function whatsappLink({
  number,
  message,
}: NonNullable<Profile["whatsapp"]>) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// New ChatGPT chat with the prompt; hints=search turns on web search so it
// can open the portfolio URL.
export function chatgptLink(prompt: string) {
  return `https://chatgpt.com/?hints=search&q=${encodeURIComponent(prompt)}`;
}

// New Claude chat with the prompt filled in.
export function claudeLink(prompt: string) {
  return `https://claude.ai/new?q=${encodeURIComponent(prompt)}`;
}

// Opens the visitor's default mail app with the address and subject filled in.
export function emailLink({ address, subject }: NonNullable<Profile["email"]>) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`;
}
