import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://campuscalc.in"),
  title: {
    default:
      "CampusCalc — Indian University CGPA, Attendance & Internal Marks Hub",
    template: "%s | CampusCalc",
  },
  description:
    "One super-fast hub with official calculators for Anna University, VTU, JNTU (JNTUH/JNTUK), SRM IST & VIT Vellore: SGPA/CGPA to percentage, attendance bunk tracker, internal marks needed to pass, and shareable semester cards.",
  keywords: [
    "CGPA to percentage India",
    "Anna University CGPA calculator",
    "VTU 2022 scheme CGPA calculator",
    "JNTUH R22 percentage calculator",
    "SRM CGPA calculator",
    "VIT FFCS GPA calculator",
    "attendance calculator 75 percent",
    "how many classes can I skip",
    "internal marks needed to pass",
  ],
  openGraph: {
    title: "CampusCalc — Indian University CGPA, Attendance & Marks Hub",
    description:
      "Accurate SGPA/CGPA to %, attendance bunk tracker, passing marks calculator & shareable semester cards for Anna Univ, VTU, JNTU, SRM & VIT.",
    type: "website",
    locale: "en_IN",
    siteName: "CampusCalc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-page)] font-sans text-[var(--text-primary)] antialiased">
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
