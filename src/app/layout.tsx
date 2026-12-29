import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeRegistry, cormorantGaramond, dmSans } from "@/theme";
import { AuthProvider } from "@/features/auth/components/AuthProvider";

export const metadata: Metadata = {
  title: "ParcelPilot — Logistics & Delivery Route Dispatch Console",
  description:
    "Last-mile delivery dispatch console connecting dispatch managers and delivery drivers.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${dmSans.variable}`}
    >
      <body>
        <ThemeRegistry>
          <AuthProvider>{children}</AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
