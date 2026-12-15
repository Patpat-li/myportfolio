import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Cheron Patrick A. Lisondra | Computer Science Student",
  description:
    "I’m Cheron, a BS Computer Science student learning web development by building my first projects. Explore what I’m working on and get in touch.",
  openGraph: {
    title: "Cheron Patrick A. Lisondra | Computer Science Student",
    description:
      "A BS Computer Science student learning web development by building one project at a time.",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 768,
        height: 768,
        alt: "Photo of Cheron Patrick A. Lisondra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheron Patrick A. Lisondra | Computer Science Student",
    description:
      "A BS Computer Science student learning web development by building one project at a time.",
    images: ["/profile.jpg"],
  },
};

// Sets the theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="bg-bg font-sans text-[17px] leading-[1.65] text-ink">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
