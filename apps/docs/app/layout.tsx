import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { KushProvider } from "@kush-ui/core";

const flama = localFont({
  src: [
    {
      path: "../public/fonts/flama/FlamaTrial-Thin.otf",
      weight: "100",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Ultralight.otf",
      weight: "200",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Light.otf",
      weight: "300",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Book.otf",
      weight: "400",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Medium.otf",
      weight: "500",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Semibold.otf",
      weight: "600",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Bold.otf",
      weight: "700",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Extrabold.otf",
      weight: "800",
      style: "normal"
    },
    {
      path: "../public/fonts/flama/FlamaTrial-Black.otf",
      weight: "900",
      style: "normal"
    }
  ],
  variable: "--font-flama"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "Kush UI — Components that don't look like components",
  description:
    "A premium open-source React component library and template collection. Dark-first, premium, editorial, minimal."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${flama.variable} ${jetbrains.variable} dark`}
    >
      <body className="antialiased font-body bg-kush-bg text-white selection:bg-kush-accent selection:text-white">
        <KushProvider smoothScroll grain grainOpacity={0.03}>
          {children}
        </KushProvider>
      </body>
    </html>
  );
}
