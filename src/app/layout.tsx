import type { Metadata, Viewport } from "next";
import { Stack_Sans_Notch, Stack_Sans_Text } from "next/font/google";
import "./globals.css";

const display = Stack_Sans_Notch({ subsets: ["latin"], variable: "--font-display", weight: "variable" });
const text = Stack_Sans_Text({ subsets: ["latin"], variable: "--font-text", weight: "variable" });

/**
 * Runs before React starts. Marks the page as scripted, and clears line breaks and comments
 * that a host adds to the head (Netlify does). React would reject the page and redraw it.
 */
const prepare = `document.documentElement.dataset.js="";for(const n of [...document.head.childNodes])if((n.nodeType===3&&!n.data.trim())||(n.nodeType===8&&/^\\s/.test(n.data)))n.remove()`;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Muhammad Imran, senior software engineer who tests AI";
const description =
  "I test whether AI gives businesses the right answer: LLM and chatbot testing, hallucination checks, test automation and API testing. Based in Pakistan, working remotely.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Muhammad Imran" }],
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  openGraph: {
    type: "profile",
    firstName: "Muhammad",
    lastName: "Imran",
    title,
    description,
    ...(siteUrl && {
      url: "/",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "The name Imran printed in pink and green lines that overlap into dark ink" }],
    }),
  },
  twitter: { card: "summary_large_image", title, description, ...(siteUrl && { images: ["/og.png"] }) },
};

export const viewport: Viewport = { themeColor: "#e4e9ee", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prepare }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
