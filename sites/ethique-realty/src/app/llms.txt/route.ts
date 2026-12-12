import { llmsTxt, markdownResponse } from "@/lib/llms";

export function GET() {
  return markdownResponse(llmsTxt());
}
