import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishnendu Dutta — Full Stack Developer",
  description:
    "Krishnendu Dutta — Full Stack Developer, Open Source Contributor, and CS student building scalable web applications and production-ready products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg text-text font-sans">
        {children}
      </body>
    </html>
  );
}
