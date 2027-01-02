import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Lilita_One } from "next/font/google";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { text } from "@/data/i18n";

const display = Lilita_One({ subsets: ["latin"], weight: "400", variable: "--font-display" });

// Runs before the page paints, so night mode never flashes white.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17361b",
};

export default function Shell({ lang, children }) {
  const t = text[lang];
  return (
    <html lang={t.htmlLang} className={display.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="tm-skip">{t.skip}</a>
        <div className="tm-page">
          <Header lang={lang} />
          <main id="main" tabIndex={-1} className="tm-main">{children}</main>
          <Footer lang={lang} />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
