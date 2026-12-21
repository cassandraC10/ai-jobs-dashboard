import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal — A KAS project",
  description: "Signal — AI careers, in focus. A KAS project for finding the companies building what comes next.",
  applicationName: "Signal",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
