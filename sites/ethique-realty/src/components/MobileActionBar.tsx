import { siteConfig } from "@/lib/site";

type Props = {
  call: string;
  whatsapp: string;
};

/** Stays on screen on phones. The header hides on scroll, so this is the call action. */
export function MobileActionBar({ call, whatsapp }: Props) {
  return (
    <div className="mobile-actions">
      <a href={`tel:${siteConfig.phoneE164}`}>{call}</a>
      <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
        {whatsapp}
      </a>
    </div>
  );
}
