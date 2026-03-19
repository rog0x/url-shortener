"use client";

import { useState, useEffect, FormEvent } from "react";

interface LinkEntry {
  code: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
}

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<LinkEntry | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [recentLinks, setRecentLinks] = useState<LinkEntry[]>([]);

  const fetchRecent = async () => {
    try {
      const res = await fetch("/api/shorten");
      if (res.ok) {
        const data = await res.json();
        setRecentLinks(data.links || []);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchRecent();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setCopied(false);

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setResult(data.link);
      setUrl("");
      fetchRecent();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    const fullUrl = `${window.location.origin}${text}`;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const fullShortUrl = (shortUrl: string) => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}${shortUrl}`;
    }
    return shortUrl;
  };

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Free URL Shortener with Analytics</h1>
          <p>
            Shorten any link, track every click, and generate QR codes.
            Simple, fast, and free.
          </p>

          <form className="shorten-form" onSubmit={handleSubmit}>
            <input
              type="url"
              placeholder="https://example.com/your-very-long-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Shortening..." : "Shorten"}
            </button>
          </form>

          {result && (
            <div className="result">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="result-url"
              >
                {fullShortUrl(result.shortUrl)}
              </a>
              <button
                className="btn-copy"
                onClick={() => copyToClipboard(result.shortUrl)}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          )}

          {error && <p className="error-msg">{error}</p>}
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="container">
          <h2>Everything You Need</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                /
              </span>
              <h3>Click Tracking</h3>
              <p>
                Monitor how many times each shortened link gets clicked.
                Real-time analytics for every URL you create.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                #
              </span>
              <h3>QR Codes</h3>
              <p>
                Generate a QR code for any shortened link. Perfect for
                print materials, presentations, and offline sharing.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                @
              </span>
              <h3>Custom Slugs</h3>
              <p>
                Choose your own short codes instead of random strings.
                Make links memorable and on-brand.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                ~
              </span>
              <h3>Expiring Links</h3>
              <p>
                Set links to automatically expire after a date or number of
                clicks. Control access to time-sensitive content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing" id="pricing">
        <div className="container">
          <h2>Simple Pricing</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Free</h3>
              <div className="pricing-amount">$0</div>
              <div className="pricing-period">forever</div>
              <ul className="pricing-features">
                <li>50 links per month</li>
                <li>Click tracking</li>
                <li>QR code generation</li>
                <li>7-day analytics history</li>
              </ul>
              <button className="pricing-btn pricing-btn-free">
                Get Started
              </button>
            </div>
            <div className="pricing-card featured">
              <span className="pricing-badge">Popular</span>
              <h3>Pro</h3>
              <div className="pricing-amount">$5</div>
              <div className="pricing-period">per month</div>
              <ul className="pricing-features">
                <li>Unlimited links</li>
                <li>Click tracking</li>
                <li>Custom slugs</li>
                <li>Expiring links</li>
                <li>QR codes with branding</li>
                <li>Lifetime analytics</li>
                <li>API access</li>
              </ul>
              <button className="pricing-btn pricing-btn-pro">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Links */}
      {recentLinks.length > 0 && (
        <section className="recent">
          <div className="container">
            <h2>Recent Links</h2>
            <div className="recent-list">
              {recentLinks.map((link) => (
                <div key={link.code} className="recent-item">
                  <div className="recent-item-left">
                    <a
                      href={`/stats/${link.code}`}
                      className="recent-short"
                    >
                      {fullShortUrl(link.shortUrl)}
                    </a>
                    <div className="recent-original">
                      {link.originalUrl}
                    </div>
                  </div>
                  <div className="recent-clicks">
                    <strong>{link.clicks}</strong> clicks
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
