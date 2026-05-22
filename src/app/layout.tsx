import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://amanraj-portfolio.vercel.app"),
  title: "Aman Raj | Data Analyst & Business Analyst Portfolio",
  description:
    "Premium portfolio website for Aman Raj, a Data Analyst and Business Analyst specializing in analytics, BI dashboards, forecasting, lead optimization, and marketing intelligence.",
  keywords: [
    "Aman Raj",
    "Data Analyst",
    "Business Analyst",
    "Marketing Analytics",
    "Power BI",
    "Tableau",
    "SQL",
    "Python",
    "Business Intelligence",
  ],
  openGraph: {
    title: "Aman Raj | Data Analyst & Business Analyst",
    description:
      "Turning complex data into revenue growth, sharper forecasts, and decision-ready insights.",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
