import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediCore - Pharmacy Management Ecosystem",
  description:
    "Open-source healthcare and pharmacy management: POS, inventory, prescriptions, suppliers, customers and analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
