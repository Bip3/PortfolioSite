import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Natalie King - Game Developer Portfolio",
  description: "Game development portfolio showcasing personal projects and contracting work",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="border-t border-gray-800 py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 text-center text-gray-400">
            <p>&copy; 2025 Natalie King. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
