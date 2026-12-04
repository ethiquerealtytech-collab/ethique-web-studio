import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ethique Realty | आपका नैतिक साथी",
  description:
    "धोलेरा स्मार्ट सिटी के लिए Ethique Realty - वेरिफाइड कागज़ात, साइट विज़िट और नैतिक लैंड एडवाइज़री।",
  alternates: {
    canonical: "https://ethiquerealty.com/hi",
    languages: {
      "en-IN": "https://ethiquerealty.com",
      "hi-IN": "https://ethiquerealty.com/hi",
    },
  },
};

export default function HindiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
