import type { Metadata } from "next";
import { Board } from "@/components/Board";

export const metadata: Metadata = {
  title: "Needs attention | Work Board",
  robots: { index: false, follow: false },
};

export default function AttentionPage() {
  return <Board attentionOnly={true} />;
}
