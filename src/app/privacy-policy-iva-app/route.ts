import { readFileSync } from "fs"
import { join } from "path"

// Serves the IVA app privacy policy HTML exactly as authored, without the
// site's header/footer/layout. Hidden page: not linked anywhere and noindex.
export const dynamic = "force-static"

export function GET() {
  const html = readFileSync(
    join(process.cwd(), "src/app/privacy-policy-iva-app/privacy.html"),
    "utf8",
  )
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  })
}
