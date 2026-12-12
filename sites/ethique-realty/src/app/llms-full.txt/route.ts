import { llmsFullTxt, markdownResponse } from "@/lib/llms";

export function GET() {
  return markdownResponse(llmsFullTxt());
}
