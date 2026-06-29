import type { Metadata } from "next";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FlowOps Systems - Build. Automate. Flow.",
    template: "%s | FlowOps Systems",
  },
  description: "FlowOps Systems designs and engineers custom software, business websites, and automation systems for SMEs, wholesalers, pharmacies, startups, SACCOs, and corporates.",
  keywords: ["custom software", "business automation", "AI automation", "web applications", "process automation", "cloud solutions", "data analytics", "FlowOps"],
  authors: [{ name: "FlowOps Systems" }],
  creator: "FlowOps Systems",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://flow-ops-systems.vercel.app"),
  icons: {
    icon: [{ url: "/favicon.jpeg", type: "image/jpeg" }],
    apple: "/brand/logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "FlowOps Systems",
    title: "FlowOps Systems - Build. Automate. Flow.",
    description: "Custom software, business websites, and automation systems engineered to grow your business.",
    images: [
      {
        url: "/brand/logo.jpeg",
        width: 1200,
        height: 430,
        alt: "FlowOps Systems Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "FlowOps Systems - Build. Automate. Flow.",
    description: "Custom software, business websites, and automation systems engineered to grow your business.",
    images: ["/brand/logo.jpeg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-ink-900 antialiased">
        {children}
        <WhatsAppButton />
        <ChatWidget />
      </body>
    </html>
  );
}
