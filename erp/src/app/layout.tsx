import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LoopC BCS | Customer Portal",
  description: "LoopC BCS — Business Controlling System. Manage your subscription, billing and team.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
