import "./globals.css"
import { Plus_Jakarta_Sans } from "next/font/google"

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"] })

export const metadata = { title: "Usaha Bareng - Bangun Usaha Bareng-Bareng", description: "Temukan ide usaha, cari partner, dan bangun bisnis bareng" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={font.className} style={{ background: "#f8f9f5" }}>{children}</body>
    </html>
  )
}