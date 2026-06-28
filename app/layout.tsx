import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jupiter — The Operating System for AI Employees",
  description:
    "Jupiter creates, manages, and scales AI employees that execute real business work autonomously. Define an outcome — your AI workforce delivers it.",
  metadataBase: new URL("https://jupiterterminal.com"),
  openGraph: {
    title: "Jupiter — Get work done.",
    description:
      "The operating system for AI employees. Deploy collaborative AI agents that run real business operations end-to-end.",
    url: "https://jupiterterminal.com",
    siteName: "Jupiter",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
