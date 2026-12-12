import { BoardPage } from "@/components/BoardPage";

export default function Home({ searchParams }: { searchParams: Promise<{ refresh?: string }> }) {
  return <BoardPage view="all" searchParams={searchParams} />;
}
