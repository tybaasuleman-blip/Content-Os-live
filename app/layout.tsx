import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content OS - AI Psychology & Relationships Blog",
  description: "Deep psychological insights about relationships, emotional intelligence, and personal growth",
  openGraph: {
    title: "Content OS",
    description: "AI-powered psychology and relationships blog",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&family=Source+Serif+Pro:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {children}
      </body>
    </html>
  )
}
