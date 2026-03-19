"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Stats {
  code: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
}

export default function StatsPage() {
  const params = useParams();
  const code = params.code as string;
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`/api/stats/${code}`);
        if (!res.ok) {
          setError("Link not found.");
          return;
        }
        const data = await res.json();
        setStats(data);
      } catch {
        setError("Failed to load stats.");
      } finally {
        setLoading(false);
      }
    };

    if (code) fetchStats();
  }, [code]);

  if (loading) {
    return (
      <main className="stats-page">
        <div className="container">
          <p style={{ color: "var(--text-secondary)" }}>Loading...</p>
        </div>
      </main>
    );
  }

  if (error || !stats) {
    return (
      <main className="stats-page">
        <div className="container">
          <h1>Link Stats</h1>
          <p className="error-msg">{error || "Link not found."}</p>
          <p style={{ marginTop: "16px" }}>
            <a href="/">Back to home</a>
          </p>
        </div>
      </main>
    );
  }

  const createdDate = new Date(stats.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <main className="stats-page">
      <div className="container">
        <h1>Link Stats</h1>
        <div className="stats-card">
          <div className="stats-row">
            <span className="stats-label">Short URL</span>
            <span className="stats-value" style={{ color: "var(--green)" }}>
              {typeof window !== "undefined"
                ? `${window.location.origin}${stats.shortUrl}`
                : stats.shortUrl}
            </span>
          </div>
          <div className="stats-row">
            <span className="stats-label">Original URL</span>
            <a
              href={stats.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="stats-value"
              style={{
                color: "var(--accent)",
                wordBreak: "break-all",
                maxWidth: "280px",
                textAlign: "right",
              }}
            >
              {stats.originalUrl}
            </a>
          </div>
          <div className="stats-row">
            <span className="stats-label">Total Clicks</span>
            <span className="stats-value clicks">{stats.clicks}</span>
          </div>
          <div className="stats-row">
            <span className="stats-label">Created</span>
            <span className="stats-value">{createdDate}</span>
          </div>
        </div>
        <p style={{ marginTop: "24px" }}>
          <a href="/">Shorten another link</a>
        </p>
      </div>
    </main>
  );
}
