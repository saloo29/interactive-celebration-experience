import type { Metadata } from "next";
import "./globals.css";
import CursorEffects from "@/components/CursorEffects";

export const metadata: Metadata = {
  title: "The 27th Edition",
  description: "A little world made just for you.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CursorEffects />
        {children}
      </body>
    </html>
  );
}
