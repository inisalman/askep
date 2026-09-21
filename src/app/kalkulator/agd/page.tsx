import { Metadata } from "next";
import AGDCalculatorClient from "./AGDCalculatorClient";

const baseUrl = "https://askep.build.web.id";

export const metadata: Metadata = {
  title: "Kalkulator Interpretasi AGD (Analisis Gas Darah)",
  description:
    "Interpretasi Analisis Gas Darah otomatis: gangguan asam-basa (respiratorik/metabolik), kompensasi (tanpa/parsial/penuh/campuran), anion gap, oksigenasi, tipe gagal napas, dan rasio P/F. Untuk perawat dan mahasiswa keperawatan.",
  keywords: [
    "interpretasi agd",
    "analisis gas darah",
    "agd calculator",
    "asidosis respiratorik",
    "asidosis metabolik",
    "alkalosis",
    "anion gap",
    "kompensasi asam basa",
    "winter formula",
    "ratio pf",
    "gagal napas tipe 1",
    "gagal napas tipe 2",
  ],
  alternates: {
    canonical: `${baseUrl}/kalkulator/agd`,
  },
  openGraph: {
    type: "website",
    url: `${baseUrl}/kalkulator/agd`,
    title: "Kalkulator Interpretasi AGD | Sobat ASKEP",
    description:
      "Interpretasi Analisis Gas Darah: asam-basa, kompensasi, anion gap, oksigenasi, dan rasio P/F.",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Kalkulator Interpretasi AGD - Sobat ASKEP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalkulator Interpretasi AGD | Sobat ASKEP",
    description:
      "Interpretasi Analisis Gas Darah: asam-basa, kompensasi, anion gap, oksigenasi, dan rasio P/F.",
    images: [`${baseUrl}/og-image.png`],
  },
};

export default function AGDCalculatorPage() {
  return <AGDCalculatorClient />;
}