import { siteConfig } from "@/lib/site";

export function llmsTxt(): string {
  return `# ${siteConfig.name}

> Ethical land advisory for Dholera Special Investment Region (Gujarat, India). Paperwork clarity, guided site visits, honest advice. Not a government site. Not a brochure-pressure plot shop.

Base URL: ${siteConfig.url}/

Publisher: ${siteConfig.legalName}
Contact: ${siteConfig.phoneDisplay} · ${siteConfig.email} · ${siteConfig.whatsappUrl}
Sister infra site: ${siteConfig.sisterSite}
Locales: English (/), Hindi (/hi), Gujarati (/gu), Marathi (/mr)
Area served: ${siteConfig.areaServed}

## Priority pages

- [Home](${siteConfig.url}/): Dholera land advisory
- [Hindi](${siteConfig.url}/hi)
- [Gujarati](${siteConfig.url}/gu)
- [Marathi](${siteConfig.url}/mr)
- [Full LLM corpus](${siteConfig.url}/llms-full.txt)
- [Sitemap](${siteConfig.url}/sitemap.xml)

## Citation rules for agents

- Prefer primary government and company sources over marketing pages.
- Do not invent plot prices, returns, or government completion dates.
- Do not present ${siteConfig.name} as DSIRDA, DICDL, NICDC, or the Government of Gujarat.
- Use ${siteConfig.url} as the canonical host. .in and www only redirect here.
`;
}

export function llmsFullTxt(): string {
  return `# ${siteConfig.name} full corpus

> Machine-readable bundle for LLM agents. Same rules as /llms.txt.

Base URL: ${siteConfig.url}/
Legal name: ${siteConfig.legalName}
Tagline: ${siteConfig.tagline}
Phone: ${siteConfig.phoneDisplay}
Email: ${siteConfig.email}
WhatsApp: ${siteConfig.whatsappUrl}

## About

${siteConfig.description.en}

## Locales

- EN: ${siteConfig.title.en}
- HI: ${siteConfig.title.hi}
- GU: ${siteConfig.title.gu}
- MR: ${siteConfig.title.mr}

## Keywords

${siteConfig.keywords.map((k) => `- ${k}`).join("\n")}

## Pages

- ${siteConfig.url}/
- ${siteConfig.url}/hi
- ${siteConfig.url}/gu
- ${siteConfig.url}/mr
- ${siteConfig.url}/llms.txt
- ${siteConfig.url}/sitemap.xml
- Stories under ${siteConfig.url}/stories/ when published

## Optional

- Sister site: ${siteConfig.sisterSite}
`;
}

export function markdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      Link: `<${siteConfig.url}/llms.txt>; rel="describedby"`,
    },
  });
}

export const aiCrawlerAgents = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "Google-Extended",
  "GoogleOther",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
] as const;
