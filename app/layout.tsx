import type { Metadata } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import { ThemeProvider } from "next-themes";

import "./globals.css";
import { cn } from "@/lib/cn";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "400", "700"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Cruxifi - Infrastructure for Critical Systems",
  description:
    "Cruxifi Labs is an infrastructure engineering company. We build products like FirmHook, for reliable webhooks, and Okubo, for everyday money, and partner with engineering teams on infrastructure audits, architecture, and implementation for reliability, scalability, and resilience.",
  openGraph: {
    title: "Cruxifi - Infrastructure for Critical Systems",
    description:
      "An infrastructure engineering company. We build FirmHook and Okubo, and partner with teams on audits, architecture, and implementation.",
    url: "https://cruxifi.com",
    siteName: "Cruxifi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cruxifi - Infrastructure for Critical Systems",
    description:
      "An infrastructure engineering company. We build FirmHook and Okubo, and partner with teams on audits, architecture, and implementation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("antialiased", outfit.variable, jetBrains.variable)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
