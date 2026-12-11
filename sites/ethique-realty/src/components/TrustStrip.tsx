import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";

type Props = {
  locale?: Locale;
};

function PillarIcon({ name }: { name: string }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    "aria-hidden": true as const,
    className: "mt-0.5 shrink-0",
  };

  if (name === "rera") {
    return (
      <svg {...props}>
        <path d="M7 3.5h7.2L18.5 8v12.5H7z" />
        <path d="M14 3.6V8h4.4" />
        <path d="M9.2 12.2h6M9.2 15.6h4" />
      </svg>
    );
  }

  if (name === "dmic") {
    return (
      <svg {...props}>
        <path d="M3.5 16.5c2.2-5.2 3.6-5.2 5.8 0s3.6 5.2 5.8 0 3.6-5.2 5.4 0" />
        <circle cx="3.5" cy="16.5" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="20.5" cy="16.5" r="1.15" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "city") {
    return (
      <svg {...props}>
        <rect x="4" y="4" width="16" height="16" />
        <path d="M4 12h16M12 4v16" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M12 3.2 19 5.8v6.1c0 4.1-2.7 6.6-7 8.1-4.3-1.5-7-4-7-8.1V5.8z" />
      <path d="M8.4 12.1 10.7 14.4 15.6 9.4" />
    </svg>
  );
}

/** Gold fact band under the hero. Static on purpose: it is the first thing after the film. */
export function TrustStrip({ locale = "en" }: Props) {
  const t = getHomeCopy(locale);

  return (
    <section className="trust-band" aria-label={t.trustLabel}>
      <ul className="section-wrap trust-band-grid">
        {t.trust.map((item) => (
          <li key={item.label} className="trust-pillar">
            <PillarIcon name={item.label} />
            <p>{item.value}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
