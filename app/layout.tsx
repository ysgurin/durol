import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Durol Cattle & Genetics | Cow Breeding & Cattle Care — Adamawa State, Nigeria",
  description:
    "Durol Cattle & Genetics is a multidisciplinary livestock veterinary agency founded by Dr. Yusuf Salihu in Adamawa State, Nigeria. Specialist cow breeding, artificial insemination, ultrasound pregnancy scans, bovine surgery, and herd vaccination across Yola, Mubi, Numan, and Ganye.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
