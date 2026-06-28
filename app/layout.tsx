import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Preloader from "@/components/Preloader";
import LenisProvider from "@/components/LenisProvider";
import GradualBlur from "@/components/GradualBlur";
import TargetCursor from "@/components/ui/TargetCursor";
import SidebarMenu from "@/components/SidebarMenu";
import CommandPalette from "@/components/CommandPalette";
import "./globals.css";

const neueMontreal = localFont({
  src: [
    {
      path: "../public/fonts/NeueMontreal-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueMontreal-LightItalic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueMontreal-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/NeueMontreal-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueMontreal-MediumItalic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/NeueMontreal-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/NeueMontreal-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Keimal Reyyan — Frontend Engineer & Freelance Developer",
    template: "%s | Keimal Reyyan",
  },
  description:
    "Keimal Reyyan is a freelance Frontend Engineer based in Indonesia, specializing in building modern, responsive, and high-performing digital experiences with clean, scalable web interfaces.",
  keywords: [
    "Keimal Reyyan",
    "frontend engineer",
    "freelance developer",
    "web developer Indonesia",
    "React developer",
    "Next.js developer",
    "UI/UX implementation",
    "interactive web experiences",
  ],
  authors: [{ name: "Keimal Reyyan", url: "https://keimalcase.my.id" }],
  creator: "Keimal Reyyan",
  metadataBase: new URL("https://keimalcase.my.id"),
  openGraph: {
    title: "Keimal Reyyan — Frontend Engineer & Freelance Developer",
    description:
      "Freelance Frontend Engineer based in Indonesia. Building modern, responsive, and high-performing digital experiences.",
    url: "https://keimalcase.my.id",
    siteName: "Keimal Reyyan Portfolio",
    type: "website",
    locale: "en_US",
    alternateLocale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keimal Reyyan — Frontend Engineer",
    description:
      "Freelance Frontend Engineer based in Indonesia. Building modern, responsive, and high-performing digital experiences.",
    creator: "@keimalreyyan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F5" },
    { media: "(prefers-color-scheme: dark)", color: "#262624" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Keimal Reyyan",
    alternateName: "Keimalcase",
    jobTitle: "Frontend Engineer",
    description:
      "Freelance Frontend Engineer specializing in building modern, responsive, and high-performing digital experiences.",
    url: "https://keimalcase.my.id",
    email: "reyyankeimal1@gmail.com",
    image: "https://keimalcase.my.id/image/self.webp",
    sameAs: [
      "https://www.linkedin.com/in/keimalreyyan/",
      "https://github.com/keimalcase",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
    nationality: {
      "@type": "Country",
      name: "Indonesia",
    },
    knowsAbout: [
      "Frontend Development",
      "React",
      "Next.js",
      "TypeScript",
      "UI/UX Implementation",
      "Web Performance",
    ],
    areaServed: "Worldwide",
    availableForHire: true,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${neueMontreal.variable} min-h-full flex flex-col antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <LenisProvider>
            <Preloader>
              <TargetCursor 
                spinDuration={2}
                hideDefaultCursor={true}
                parallaxOn={true}
                targetSelector=".cursor-target"
              />
              <CommandPalette />
              <SidebarMenu />
              {children}
              <GradualBlur
                target="page"
                position="bottom"
                height="7rem"
                strength={4}
                divCount={4}
                curve="bezier"
                exponential
                opacity={1}
              />
            </Preloader>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}