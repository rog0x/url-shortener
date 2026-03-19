export interface LinkEntry {
  code: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
  createdAt: string;
}

class LinkStore {
  private links: Map<string, LinkEntry> = new Map();

  private generateCode(): string {
    const chars = "abcdefghijkmnpqrstuvwxyz23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  create(originalUrl: string, customSlug?: string): LinkEntry {
    const code = customSlug || this.generateCode();

    if (this.links.has(code)) {
      throw new Error("Code already exists");
    }

    const entry: LinkEntry = {
      code,
      originalUrl,
      shortUrl: `/${code}`,
      clicks: 0,
      createdAt: new Date().toISOString(),
    };

    this.links.set(code, entry);
    return entry;
  }

  get(code: string): LinkEntry | undefined {
    return this.links.get(code);
  }

  incrementClicks(code: string): LinkEntry | undefined {
    const entry = this.links.get(code);
    if (entry) {
      entry.clicks++;
    }
    return entry;
  }

  getRecent(limit: number = 10): LinkEntry[] {
    return Array.from(this.links.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }
}

// Singleton — persists across hot reloads in dev
const globalForStore = globalThis as unknown as { linkStore: LinkStore };
export const linkStore = globalForStore.linkStore || new LinkStore();
globalForStore.linkStore = linkStore;
