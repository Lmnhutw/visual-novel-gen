import type { Metadata } from "next";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site-metadata";

import "@/app/globals.css";

export const metadata: Metadata = {
  ...pageMetadata(SITE_NAME, SITE_DESCRIPTION),
  metadataBase: new URL(SITE_URL),
  robots: { index: false, follow: true },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
