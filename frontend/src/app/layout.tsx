import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "A&A Autowreckers & Metals — Scrap Metal & Vehicle Recycling in Barrie",
  description:
    "A&A Autowreckers & Metals buys and recycles ferrous and non-ferrous scrap metal, end-of-life vehicles, batteries and catalytic converters in Barrie, Ontario.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout head applies globally to every route; this rule targets the old Pages Router _document */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
