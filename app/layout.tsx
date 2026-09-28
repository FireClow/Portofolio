import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Tx } from "@/components/tx";
import { ui } from "@/lib/content";
import { languageInitScript } from "@/lib/language-script";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const title = "Kenji Lawrence — Computer Science Student | Software Engineering & AI";
const description =
  "Portfolio of Kenji Lawrence, a Computer Science student at BINUS University focused on software engineering, web development, and AI.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/portrait.jpg", alt: "Portrait of Kenji Lawrence" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portrait.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: languageInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          <Tx text={ui.skip} />
        </a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
