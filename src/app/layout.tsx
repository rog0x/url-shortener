import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "rog0x Links - Free URL Shortener with Analytics",
  description:
    "Shorten URLs, track clicks, generate QR codes, and create custom slugs. Free URL shortener with built-in analytics by rog0x.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <a href="/" className="logo">
              rog0x<span>Links</span>
            </a>
            <nav>
              <ul className="header-links">
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container">
            rog0x Links &mdash; Built by rog0x
          </div>
        </footer>
      </body>
    </html>
  );
}
