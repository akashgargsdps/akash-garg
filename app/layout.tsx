import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { getPortfolioData } from "@/lib/cms-store";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProviders } from "@/components/providers/MotionProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const dynamic = "force-dynamic";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://akashgargdev.netlify.app";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolioData();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.name} — ${profile.title}`,
      template: `%s | ${profile.name}`,
    },
    description: profile.summary,
    keywords: [
      profile.name,
      "Senior Java Backend Developer",
      "Apache Camel",
      "Spring Boot",
      "Microservices",
      "Enterprise Integration",
      "AWS",
      "Azure DevOps",
      "Claude Code",
      "Model Context Protocol",
      "MCP",
    ],
    authors: [{ name: profile.name }],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      title: `${profile.name} — ${profile.title}`,
      description: profile.oneLiner,
      siteName: `${profile.name} Portfolio`,
      images: [
        {
          url: "/images/og-cover.png",
          width: 1200,
          height: 630,
          alt: `${profile.name} — ${profile.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name} — ${profile.title}`,
      description: profile.oneLiner,
      images: ["/images/og-cover.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#07090d" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme-preference');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { profile } = await getPortfolioData();

  const sameAs = [profile.contact.linkedinUrl, profile.contact.githubUrl].filter(
    (u): u is string => Boolean(u)
  );

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    email: `mailto:${profile.contact.email}`,
    url: siteUrl,
    sameAs,
    worksFor: {
      "@type": "Organization",
      name: profile.employer,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Apache Camel",
      "Microservices",
      "Enterprise Integration",
      "AWS",
      "Azure DevOps",
      "Claude Code",
      "Model Context Protocol",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProviders>
            <Navbar profile={profile} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer profile={profile} />
          </MotionProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
