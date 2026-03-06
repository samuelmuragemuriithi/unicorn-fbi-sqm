import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Update metadata to fit the "Unicorn" FBI theme
export const metadata: Metadata = {
  title: "SIU | UNICORN_TERMINAL",
  description: "Federal Bureau of Investigation - Synthetic Intelligence Unit",
};

// ... (imports remain the same)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `window.ethereum = { isMetaMask: true, request: () => Promise.resolve() };`
        }} />
      </head>
      <body
        // ADD THIS LINE BELOW
        suppressHydrationWarning={true} 
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  );
}