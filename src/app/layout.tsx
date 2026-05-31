import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammed Atta | Backend Engineer & ML Enthusiast",
  description:
    "Personal portfolio of Mohammed Atta — Computer Science student specializing in backend engineering with ASP.NET Core, machine learning, and modern software architecture.",
  keywords: [
    "Mohammed Atta",
    "Backend Developer",
    "ASP.NET Core",
    "Machine Learning",
    "Software Engineer",
    "Portfolio",
    "C#",
    "Python",
  ],
  authors: [{ name: "Mohammed Atta" }],
  openGraph: {
    title: "Mohammed Atta | Backend Engineer & ML Enthusiast",
    description:
      "Personal portfolio of Mohammed Atta — Computer Science student specializing in backend engineering and machine learning.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Atta | Backend Engineer & ML Enthusiast",
    description:
      "Personal portfolio of Mohammed Atta — Computer Science student specializing in backend engineering and machine learning.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
