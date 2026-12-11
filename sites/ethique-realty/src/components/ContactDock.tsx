import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site";

type Props = {
  enquire: string;
  whatsapp: string;
};

/**
 * Enquire sits above WhatsApp.
 * On a phone WhatsApp is already in the bottom bar, so only Enquire floats, clear of that bar.
 */
export function ContactDock({ enquire, whatsapp }: Props) {
  return (
    <div className="contact-dock">
      <a href="#enquire" className="btn-cta contact-dock-enquire">
        {enquire}
      </a>
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp}
        className="wa-fab"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
