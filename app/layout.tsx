import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CueUp: challenge friends, confirm the score, climb the ratings",
  description:
    "CueUp is the snooker app for club players in Pakistan. Challenge a friend, both confirm the score, and the rating moves.",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
