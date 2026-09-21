import { Metadata } from "next";
import ROXCalculatorClient from "./ROXCalculatorClient";

const baseUrl = "https://askep.build.web.id";

export const metadata: Metadata = {
  title: "Kalkulator ROX Index (HFNC)",
  description:
    "Hitung ROX index untuk memprediksi keberhasilan terapi High-Flow Nasal Cannula (HFNC) berdasarkan SpO2, FiO2, dan frekuensi napas. Lengkap dengan cutoff per jam terapi dan riwayat pemantauan serial.",
  keywords: [
    "kalkulator rox",
    "rox index",
    "rox index calculator",
    "HFNC",
    "high flow nasal cannula",
    "prediksi gagal hfnc",
    "prediksi intubasi",
    "spo2 fio2 ratio",
    "terapi oksigen perawat",
    "kalkulator keperawatan",
  ],
  alternates: {
    canonical: `${baseUrl}/kalkulator/rox`,
  },
  openGraph: {
    type: "website",
    url: `${baseUrl}/kalkulator/rox`,
    title: "Kalkulator ROX Index (HFNC) | Sobat ASKEP",
    description:
      "Prediksi keberhasilan terapi HFNC dengan ROX index: (SpO2/FiO2) ÷ frekuensi napas.",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Kalkulator ROX Index - Sobat ASKEP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalkulator ROX Index (HFNC) | Sobat ASKEP",
    description:
      "Prediksi keberhasilan terapi HFNC dengan ROX index: (SpO2/FiO2) ÷ frekuensi napas.",
    images: [`${baseUrl}/og-image.png`],
  },
};

export default function ROXCalculatorPage() {
  return <ROXCalculatorClient />;
}