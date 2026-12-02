import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Planwise — Project planning for ambitious teams",
  description: "Plan projects, align your team, and ship meaningful work in one focused workspace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
