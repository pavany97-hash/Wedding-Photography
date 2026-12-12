import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Pavan Yeddala Photography | Portraits, Concerts, Nightlife & Pre-Weddings",
  description:
    "Official portfolio of Pavan Yeddala (@pavanykphotographyofficial) — Photographer & Filmmaker across Bengaluru and Andhra Pradesh for portraits, concerts, nightlife, and weddings.",
  openGraph: {
    title:
      "Pavan Yeddala Photography | Portraits, Concerts, Nightlife & Pre-Weddings",
    description:
      "Model portfolios, live concert & pub coverage, filmmaking, and candid pre-wedding stories across Bengaluru & South India.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#0a0908] text-[#f5efe6] font-sans selection:bg-[#c9a461]/30 selection:text-[#f5efe6]">
        {children}
      </body>
    </html>
  );
}
