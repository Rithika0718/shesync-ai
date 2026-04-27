import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CrisisProvider } from "@/context/CrisisContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CrisisSync AI — AI-Powered Emergency Response",
  description: "Elite command center for hotel emergency coordination and AI-powered guest support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className={`${inter.className} min-h-full flex flex-col bg-navy text-white`}>
        <CrisisProvider>
          {children}
        </CrisisProvider>
      </body>
    </html>
  );
}
