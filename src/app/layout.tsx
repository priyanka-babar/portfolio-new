import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import LenisProvider from "@/components/LenisProvider";
import { Rubik } from "next/font/google";
import SoundButton from "@/components/SoundButton";
import AudioProvider from "@/components/AudioProvider";

const spaceGrotesk = Rubik({
  subsets: ["latin"],
  variable: "--font-main",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="bg-black text-white">
        <AudioProvider>
          <LenisProvider>
            <Navbar />
            {children}
            <SoundButton />
          </LenisProvider>
        </AudioProvider>

        <Analytics />
        <SpeedInsights />

        {/* Structured Data (Schema.org) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Priyanka Babar",
              url: "https://priyankababar.live",
              jobTitle: "Full Stack Developer (React.js, TypeScript, Node.js)",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressCountry: "India",
              },
              sameAs: [
                "https://github.com/priyanka-babar",
                "https://www.linkedin.com/in/babar-priyanka",
              ],
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": "https://priyankababar.live",
              },


            }),
          }}
        />
      </body>
    </html>
  );
}

// SEO Metadata
export const metadata = {
  title: {
    default: "Priyanka Babar | MERN Stack Developer",
    template: "%s | Priyanka Babar",
  },
  description: "Priyanka Babar is a Pune-based MERN Stack Developer with 2+ years of experience building scalable, high-performance full-stack web applications using React.js, TypeScript, Node.js, Express.js & MongoDB. Delivered large-scale municipal projects for Pimpri Chinchwad Municipal Corporation.",

  openGraph: {
    title: "Priyanka Babar | MERN Stack Developer",
    description: "Priyanka Babar is a Pune-based MERN Stack Developer with 2+ years of experience building scalable, high-performance full-stack web applications using React.js, TypeScript, Node.js, Express.js & MongoDB. Delivered large-scale municipal projects for Pimpri Chinchwad Municipal Corporation.",
    url: "https://priyankababar.live",
    siteName: "Priyanka Babar Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Priyanka Babar | MERN Stack Developer",
    description: "Priyanka Babar is a Pune-based MERN Stack Developer with 2+ years of experience building scalable, high-performance full-stack web applications using React.js, TypeScript, Node.js, Express.js & MongoDB. Delivered large-scale municipal projects for Pimpri Chinchwad Municipal Corporation.",
    images: ["/og-image.png"],
  },
};