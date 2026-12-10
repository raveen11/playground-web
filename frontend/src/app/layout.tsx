import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WebSocketProvider } from "@/components/WebSocketProvider";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  fallback: ["Open Sans", "Open sans", "sans-serif"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rabin Neupane — Cloud / Frontend Engineer",
  description:
    "Portfolio of Rabin Neupane, Cloud / Frontend Engineer at Ekbana Solutions with 6+ years of experience building scalable React, Next.js, TypeScript, real-time MQTT/WebRTC, and AI workflow applications.",
  keywords: [
    "Rabin Neupane",
    "Cloud Engineer",
    "Frontend Engineer",
    "Ekbana Solutions",
    "Treeleaf Technologies",
    "React",
    "Next.js",
    "TypeScript",
    "Redux",
    "Zustand",
    "TanStack Query",
    "MQTT",
    "WebRTC",
  ],
  authors: [{ name: "Rabin Neupane" }],
  openGraph: {
    title: "Rabin Neupane — Cloud / Frontend Engineer",
    description:
      "Cloud / Frontend Engineer at Ekbana Solutions. Building scalable React, Next.js, TypeScript, real-time collaboration, and AI workflow platforms.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light-theme" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("playground-web:theme");var r=document.documentElement;if(t==="dark"){r.classList.remove("light-theme");r.classList.add("dark");}else{r.classList.remove("dark");r.classList.add("light-theme");}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${openSans.variable} font-sans antialiased bg-[var(--background)] text-[var(--foreground)] min-h-screen`}
      >
        <ThemeProvider>
          <WebSocketProvider>{children}</WebSocketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
