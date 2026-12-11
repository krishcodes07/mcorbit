import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  Geist,
  Geist_Mono,
  Silkscreen,
} from "next/font/google";
import "./globals.css";
import { SERVER_CONFIG } from "@/lib/server-config";
import { MotionProvider } from "@/components/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0F0D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SERVER_CONFIG.siteUrl),
  title: {
    default: `${SERVER_CONFIG.name} — A World Beyond Ordinary`,
    template: `%s | ${SERVER_CONFIG.name}`,
  },
  description:
    "Official website for MCOrbit SMP, a community-driven Minecraft multiplayer server featuring Survival, Lifesteal, OneBlock, and Parkour.",
  keywords: [
    "MCOrbit",
    "MCOrbit SMP",
    "Minecraft server",
    "Minecraft Survival",
    "Minecraft Lifesteal",
    "Minecraft OneBlock",
    "Minecraft Parkour",
    SERVER_CONFIG.ip,
  ],
  openGraph: {
    title: `${SERVER_CONFIG.name} — A World Beyond Ordinary`,
    description:
      "Build your legacy, challenge your rivals and explore Survival, Lifesteal, OneBlock, and Parkour on MCOrbit SMP.",
    url: SERVER_CONFIG.siteUrl,
    siteName: SERVER_CONFIG.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-world.jpg",
        width: 1408,
        height: 768,
        alt: "MCOrbit SMP twilight voxel landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SERVER_CONFIG.name} — A World Beyond Ordinary`,
    description:
      "Join MCOrbit SMP at mcorbit.play.hosting for Survival, Lifesteal, OneBlock, and Parkour.",
    images: ["/images/hero-world.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} ${silkscreen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F0D] text-[#F3F5EF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded focus:bg-[#8BE04E] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0B0F0D]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
