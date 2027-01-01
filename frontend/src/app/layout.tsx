
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMICS Global | Learning Portal",
  description:
    "Learn technical skills, explore career guidance and prepare for your future with AMICS Global.",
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
