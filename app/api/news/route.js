const FEEDS = [
  ["WWE General", "https://news.google.com/rss/search?q=WWE%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["WWE Raw", "https://news.google.com/rss/search?q=WWE%20Raw%20preview%20OR%20results%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["WWE SmackDown", "https://news.google.com/rss/search?q=WWE%20SmackDown%20preview%20OR%20results%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["WWE PLE", "https://news.google.com/rss/search?q=WWE%20PLE%20card%20matches%20when%3A14d&hl=en-US&gl=US&ceid=US:en"]
];

function decodeHtml(s = "") {
  return s
    .replace(/<!\[CDATA\[/g, "")
    .replace(/\]\]>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function tag(item, name) {
  const re = new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, "i");
  const match = item.match(re);
  return decodeHtml(match ? match[1].trim() : "");
}

function summarize(title) {
  const clean = title.replace(/ - [^-]+$/,"").trim();
  if (/preview|card|match/i.test(clean)) return "Card/preview item to review for expected appearances and show setup.";
  if (/results|winner|defeat|retains|champion/i.test(clean)) return "Results item to review for scoring, wins, title changes, and momentum.";
  if (/rumor|report|expected|plans/i.test(clean)) return "Rumor/context item. Use for planning, not final scoring proof.";
  return "News item to review for roster momentum, storylines, or fantasy impact.";
}

export async function GET() {
  const all = [];
  for (const [category, url] of FEEDS) {
    try {
      const res = await fetch(url, { next: { revalidate: 900 } });
      const xml = await res.text();
      const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
      for (const item of items.slice(0, 8)) {
        const title = tag(item, "title");
        const link = tag(item, "link");
        const pubDate = tag(item, "pubDate");
        const source = tag(item, "source");
        if (title && link) all.push({ category, title, link, pubDate, source, quick_read: summarize(title) });
      }
    } catch (e) {
      all.push({ category, title: "Could not load feed", link: "", pubDate: "", source: "System", quick_read: e.message });
    }
  }

  const seen = new Set();
  const deduped = all.filter(x => {
    const key = x.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 24);

  return Response.json({ updated_at: new Date().toISOString(), articles: deduped });
}