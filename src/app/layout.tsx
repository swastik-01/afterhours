import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Syne } from "next/font/google";
import "./globals.css";
import { FestivalProvider } from "@/context/FestivalContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { RouteTransitionVeil } from "@/components/layout/RouteTransitionVeil";
import { SignalNav } from "@/components/layout/SignalNav";
import { AfterhoursFooter } from "@/components/layout/AfterhoursFooter";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: {
    default: "AFTERHOURS // IX — Electronic Music Festival",
    template: "%s · AFTERHOURS // IX",
  },
  description:
    "Enter a different frequency. 72 hours of underground electronic synthesis, spatial sound chambers, and kinetic visual architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-asphalt text-chalk antialiased">
        <FestivalProvider>
          <SmoothScrollProvider>
            <RouteTransitionVeil />
            <SignalNav />
            <main className="flex-1">{children}</main>
            <AfterhoursFooter />
          </SmoothScrollProvider>
        </FestivalProvider>
      </body>
    </html>
  );
}
