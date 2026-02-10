import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aayush Rakesh Nagpal - Software Architect",
  description: "Professional resume of Aayush Rakesh Nagpal, Software Architect with 7+ years of experience in high-availability systems, team leadership, and AI-enabled engineering.",
  keywords: "Software Architect, Team Lead, Distributed Systems, High Availability, AI Engineering",
  authors: [{ name: "Aayush Rakesh Nagpal" }],
  openGraph: {
    title: "Aayush Rakesh Nagpal - Software Architect",
    description: "Professional resume showcasing 7+ years of experience in software architecture and team leadership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
