import type { Metadata } from "next";
import { BoardPage } from "@/components/BoardPage";

export const metadata: Metadata = {
  title: "Previews",
  robots: { index: false, follow: false },
};

export default function PreviewsPage({ searchParams }: { searchParams: Promise<{ refresh?: string }> }) {
  return <BoardPage view="previews" searchParams={searchParams} />;
}
