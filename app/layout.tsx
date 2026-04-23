import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FutZone - Booking Lapangan Futsal",
  description: "Sistem Manajemen Booking Lapangan Futsal FutZone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" style={{ colorScheme: "light" }}>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
