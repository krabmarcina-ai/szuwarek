import type { Metadata } from "next";
import { Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Szuwarek – Wypożyczalnia Kajaków i Rowerów Wodnych | Złotniczki k. Poznania",
  description:
    "Szuwarek — wypożyczalnia kajaków i rowerów wodnych w Złotniczkach koło Poznania. Spędź niezapomniany czas na wodzie z rodziną lub znajomymi. Otwarte codziennie od maja do września.",
  keywords:
    "wypożyczalnia kajaków Poznań, rowery wodne Złotniczki, kajaki Tarnowo Podgórne, wypożyczalnia sprzętu wodnego, kajaki nad jeziorem Poznań",
  openGraph: {
    title: "Szuwarek – Wypożyczalnia Kajaków i Rowerów Wodnych",
    description: "Kajaki i rowery wodne w Złotniczkach k. Poznania. Rodzinna przygoda na wodzie — otwarte codziennie!",
    locale: "pl_PL",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Szuwarek",
  description: "Wypożyczalnia kajaków i rowerów wodnych w Złotniczkach koło Poznania.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Złotniczki",
    addressLocality: "Tarnowo Podgórne",
    postalCode: "62-080",
    addressCountry: "PL",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "09:00",
    closes: "20:00",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${barlowCondensed.variable} ${barlow.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
