import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChidiApps — Websites and mobile apps for local businesses",
  description: "ChidiApps builds websites and mobile apps for local businesses, with simple monthly pricing."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
