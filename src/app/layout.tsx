import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal — A KAS project",
  description: "A clearer view of what’s next. Curated AI roles from the companies building what comes next.",
  applicationName: "Signal",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: {
    title: "Signal — A KAS project",
    description: "A clearer view of what’s next. Curated AI roles from the companies building what comes next.",
    url: "https://signal-cas.vercel.app",
    siteName: "Signal",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Signal — AI careers, in focus" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal — A KAS project",
    description: "A clearer view of what’s next. Curated AI roles from the companies building what comes next.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
