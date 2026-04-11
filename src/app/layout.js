import "./globals.css";
import { Lilita_One } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";

const display = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata = {
  title: "Tama Supermarket | Filipino & Asian Groceries in Vancouver",
  description:
    "Filipino and Asian groceries, $1 veggies and fruit every day, frozen goods, snacks and pantry staples at 698 Kingsway, Vancouver. Open daily.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <div className="tm-page">
          <Header />
          <main className="tm-main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
