import type { Metadata } from "next";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import '@fontsource/geist-sans/400.css';
import '@fontsource/geist-mono/400.css';

export const metadata: Metadata = {
  title: "Praktikum 5 - Web Development Portfolio",
  description: "Professional web development and design solutions using Next.js and React",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-geist-sans font-geist-mono">
        {children}
      </body>
    </html>
  );
}
