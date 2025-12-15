
'use client';

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { ProjectProvider } from "@/context/ProjectContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

// Since we're using 'use client' for context, we can't export metadata from here.
// You can move this to a separate file or a layout component that's a server component
// if you need to have metadata. For now, it is commented out.
//
// export const metadata: Metadata = {
//   title: "ProdFin Dashboard",
//   description: "Financial Dashboard for Production Management",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>ProdFin Dashboard</title>
        <meta name="description" content="Financial Dashboard for Production Management" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          inter.variable
        )}
      >
        <ProjectProvider>
          {children}
        </ProjectProvider>
        <Toaster />
      </body>
    </html>
  );
}
