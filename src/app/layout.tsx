import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Landix | System Initialization",
  description:
    "We are dismantling the old structure to build a new foundation. Landix is transitioning into a high-fidelity architecture for modern web experiences. v2.0 is currently compiling.",
  keywords: [
    "Landix v2",
    "high-fidelity UI",
    "Next.js architecture",
    "React foundations",
    "Tailwind design system",
    "web primitives",
    "digital art rendering",
  ],
  icons: {
    icon: "/images/favicon.ico",
  },
  metadataBase: new URL("https://landix.art"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased`}>{children}</body>
    </html>
  );
}
