import localFont from "next/font/local";
import { Header, Footer } from "@/components/layout/Frame";
import "./globals.css";
import "./home.css";
import "./interior.css";
const display = localFont({
  src: "./fonts/cormorant-garamond.woff2",
  variable: "--display",
  weight: "300 700",
});
const body = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--body",
  weight: "200 800",
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={display.variable + " " + body.variable}
    >
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
