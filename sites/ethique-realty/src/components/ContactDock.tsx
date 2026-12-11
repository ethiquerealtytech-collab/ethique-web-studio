import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site";

type Props = {
  enquire: string;
  whatsapp: string;
};

/**
 * Enquire is a right-edge tab, separate from the green WhatsApp control.
 * On a phone WhatsApp lives in the bottom bar, so only the tab is shown.
 */
export function ContactDock({ enquire, whatsapp }: Props) {
  return (
    <div className="contact-dock">
      <a href="#enquire" className="contact-dock-enquire">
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
