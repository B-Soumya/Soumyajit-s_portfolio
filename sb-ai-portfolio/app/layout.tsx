import type { Metadata, Viewport } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

const SITE_URL = "https://soumyajit-basak.vercel.app"; // update after deploy

export const viewport: Viewport = {
  themeColor: "#04060e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Soumyajit Basak — Data Scientist × Generative AI Engineer",
  description:
    "Premium AI portfolio of Soumyajit Basak: pricing optimization, GenAI, LLMs, RAG systems, AI agents and production data science. 5+ years across FMCG, pharma, healthcare and aerospace.",
  keywords: [
    "Data Scientist", "Generative AI", "LLM", "RAG", "AI Agents", "MLOps",
    "Pricing Optimization", "NLP", "Soumyajit Basak", "Kolkata",
  ],
  authors: [{ name: "Soumyajit Basak", url: SITE_URL }],
  creator: "Soumyajit Basak",
  publisher: "Soumyajit Basak",
  applicationName: "Soumyajit Basak — AI Portfolio",
  category: "technology",
  alternates: { canonical: SITE_URL },
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Soumyajit Basak — Data Scientist × Generative AI Engineer",
    description:
      "AI command center portfolio: RAG systems, pricing optimization engines, LLM agents and production data science.",
    siteName: "SB // AI",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Soumyajit Basak — AI Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumyajit Basak — Data Scientist × Generative AI Engineer",
    description: "RAG systems · Pricing optimization · LLM agents · Production AI",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Soumyajit Basak",
    jobTitle: "Data Scientist & Generative AI Engineer",
    url: SITE_URL,
    email: "mailto:soumyajit.basak2014@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
    alumniOf: "International Institute for Population Sciences",
    worksFor: [
      { "@type": "Organization", name: "Aria Intelligent Solutions" },
      { "@type": "Organization", name: "DatabreaksAI", url: "https://www.databreaksai.co.in" },
    ],
    founder: {
      "@type": "Organization",
      name: "DatabreaksAI",
      url: "https://www.databreaksai.co.in",
      description: "Ed-tech venture making high-quality data-science education accessible to everyone.",
    },
    sameAs: [
      "https://www.linkedin.com/in/soumyajit-basak996/",
      "https://github.com/B-Soumya",
      "https://sites.google.com/view/basakstat",
      "https://www.databreaksai.co.in",
    ],
    knowsAbout: [
      "Data Science", "Generative AI", "Large Language Models", "RAG",
      "Pricing Optimization", "NLP", "Machine Learning", "Statistics",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Soumyajit Basak — AI Portfolio",
    url: SITE_URL,
    author: { "@type": "Person", name: "Soumyajit Basak" },
    inLanguage: "en",
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
