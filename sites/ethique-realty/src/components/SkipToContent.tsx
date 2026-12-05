/** First focusable control for keyboard and assistive tech users. */
export function SkipToContent({ label = "Skip to content" }: { label?: string }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-cream focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-forest focus:outline focus:outline-2 focus:outline-cognac"
    >
      {label}
    </a>
  );
}
