import { NotFoundContent } from "@/components/NotFound";
import { restoreTheme } from "@/lib/theme";
import "./globals.css";

export default function GlobalNotFound() {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head><body><main><NotFoundContent locale="en" /></main></body></html>;
}
