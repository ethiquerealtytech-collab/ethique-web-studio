import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site";

type Props = {
  label?: string;
};

/** Desktop only. Phones use the bottom Call / WhatsApp bar, which does not hide on scroll. */
export function WhatsAppFab({ label = "WhatsApp" }: Props) {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="wa-fab fixed bottom-5 right-5 z-50"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
