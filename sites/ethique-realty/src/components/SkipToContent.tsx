/** First focusable control for keyboard and assistive tech users. */
export function SkipToContent({ label = "Skip to content" }: { label?: string }) {
  return (
    <a
      href="#main"
      className="absolute left-4 top-4 z-[100] -translate-y-[120%] rounded-sm bg-cream px-4 py-2 font-mono text-sm text-forest outline outline-2 outline-cognac transition focus:translate-y-0"
    >
      {label}
    </a>
  );
}
