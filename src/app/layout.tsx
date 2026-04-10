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
  title: "Szuwarek – Kajaki i Rowerki Wodne | Złotniczki, Puszcza Zielonka",
  description:
    "Szuwarek — wypożyczalnia kajaków i rowerków wodnych w Złotniczkach (Puszcza Zielonka). Spędź niezapomniany czas na wodzie z rodziną lub znajomymi. Tel: 663 524 788.",
  keywords:
    "wypożyczalnia kajaków Pobiedziska, rowerki wodne Złotniczki, kajaki Puszcza Zielonka, wypożyczalnia sprzętu wodnego Poznań, szlak kajakowy Puszcza Zielonka",
  openGraph: {
    title: "Szuwarek – Kajaki i Rowerki Wodne | Puszcza Zielonka",
    description: "Kajaki i rowerki wodne w Złotniczkach, Puszcza Zielonka. Rodzinna przygoda na wodzie — zadzwoń: 663 524 788!",
    locale: "pl_PL",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Szuwarek kajaki i rowerki wodne",
  description: "Wypożyczalnia kajaków i rowerków wodnych w Złotniczkach, Puszcza Zielonka.",
  telephone: "+48663524788",
  email: "szuwarek.kajaki@interia.pl",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Złotniczki 12",
    addressLocality: "Pobiedziska",
    postalCode: "62-010",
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
