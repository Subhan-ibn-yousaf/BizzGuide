import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { AmbientBackground } from "@/components/layout/ambient-background";
import { ClientProviders } from "@/components/providers/client-providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bizguide.example"),
  title: {
    default: "BizGuide — Independent BizSkills Research",
    template: "%s | BizGuide",
  },
  description:
    "Independent educational guide to BizSkills courses, policies, earning models, and risk factors. Not affiliated with BizSkills.",
  openGraph: {
    title: "BizGuide — Understand BizSkills Before You Join",
    description:
      "Research courses, refunds, affiliate rules, and earning paths with source-linked evidence.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-text antialiased`}
      >
        <ThemeProvider>
          <AmbientBackground />
          <ClientProviders>{children}</ClientProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}