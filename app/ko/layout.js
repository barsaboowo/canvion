import '@fontsource-variable/dm-sans/index.css'
import '../style.css'

export default function Layout({ children }) {
  return <html lang="ko" className="motion-safe:scroll-smooth">
    <body className="mx-auto w-[92%] max-w-[1320px] font-medium text-ink break-keep">{children}</body>
  </html>
}
