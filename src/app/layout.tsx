import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

// Italic serif for testimonial quotes
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "Behtafood | Order food around campus",
  description:
    "Order from your favourite restaurants around campus and get your food delivered straight to you, or order ahead and pick it up when you arrive.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${newsreader.variable} h-full antialiased`}>
      <body className="min-h-full overflow-x-clip">{children}</body>
    </html>
  );
}
