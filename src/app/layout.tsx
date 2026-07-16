import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScrollProvider from "@/components/animations/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingQuickActions from "@/components/layout/FloatingQuickActions";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Chromopark Research Centre | Excellence in Scientific Research & Training",
    template: "%s | Chromopark Research Centre",
  },
  description: "Chromopark Research Centre is a premier institution specializing in advanced research, academic projects, professional training, and consultancy in Microbiology, Biotechnology, and Life Sciences.",
  keywords: ["Chromopark", "Research Centre", "Microbiology Research", "Biotechnology", "Biochemistry", "Life Sciences", "Academic Projects", "Scientific Internships"],
  authors: [{ name: "Chromopark Research Centre" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-primary-text bg-white">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
          <FloatingQuickActions />
        </SmoothScrollProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Chromopark Research Centre",
              "url": "https://chromopark.org",
              "logo": "https://chromopark.org/logo-chromepark.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-99402-92388",
                "contactType": "Admissions & Inquiry",
                "email": "chromoparkrl@gmail.com",
                "areaServed": "IN",
                "availableLanguage": ["English"]
              },
              "sameAs": [
                "https://www.linkedin.com/company/chromopark-research-centre"
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
