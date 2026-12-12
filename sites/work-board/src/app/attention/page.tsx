import type { Metadata } from "next";
import { BoardPage } from "@/components/BoardPage";

export const metadata: Metadata = {
  title: "Needs attention",
  robots: { index: false, follow: false },
};

export default function AttentionPage({ searchParams }: { searchParams: Promise<{ refresh?: string }> }) {
  return <BoardPage view="attention" searchParams={searchParams} />;
}
