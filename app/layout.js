// app/layout.js
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Lora } from "next/font/google";

// Kaunis, selkeä serif-fontti koko sivulle
const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Hieronta Matti Partio",
  description:
    "Ammattitaitoista hierontaa kotiisi tai vastaanotolle Helsingissä, Espoossa ja Vantaalla.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fi">
      <body
        className={`${lora.className} bg-white text-slate-900 antialiased`}
      >
        <div className="relative min-h-screen">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
