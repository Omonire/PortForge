import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PortForge — AI Portfolio Engineering",
  description: "Turn your GitHub work into a production-ready portfolio. PortForge analyses your repositories, extracts verifiable evidence, and generates real editable portfolio code.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
