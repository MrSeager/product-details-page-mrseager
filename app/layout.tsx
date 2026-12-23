import type { Metadata } from "next";
import { Geist, Geist_Mono, Open_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Details Page by Mr. Seager",
  description: "Product Details Page created using Next.JS, TypeScript and Tailwind",
  openGraph: {
    title: "Product Details Page by Mr. Seager",
    description: "Product Details Page created using Next.JS, TypeScript and Tailwind",
    images: [
      {
        url: "/images/Screenshot 2026-10-27 111349.png",
        width: 542,
        height: 101,
      },
    ],
  },
  twitter: {
    card: "summary",
    images: ["/images/Screenshot 2026-10-27 111349.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
