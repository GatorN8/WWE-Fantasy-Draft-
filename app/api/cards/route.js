function nextWeekday(targetDay) {
  const now = new Date();
  const copy = new Date(now);
  const day = copy.getDay();
  let add = (targetDay - day + 7) % 7;
  if (add === 0) add = 7;
  copy.setDate(copy.getDate() + add);
  return copy.toISOString().slice(0,10);
}

const SEARCHES = [
  ["Raw", "https://news.google.com/rss/search?q=WWE%20Raw%20preview%20matches%20card%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["SmackDown", "https://news.google.com/rss/search?q=WWE%20SmackDown%20preview%20matches%20card%20when%3A7d&hl=en-US&gl=US&ceid=US:en"],
  ["PLE", "https://news.google.com/rss/search?q=WWE%20PLE%20match%20card%20upcoming%20when%3A30d&hl=en-US&gl=US&ceid=US:en"]
];

function decodeHtml(s = "") {
  return s.replace(/<!\[CDATA\[/g, "").replace(/\]\]>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
function tag(item, name) {
  const re = new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, "i");
  const match = item.match(re);
  return decodeHtml(match ? match[1].trim() : "");
}

async function headlines(kind, url) {
  try {
    const res = await fetch(url, { next: { revalidate: 900 } });
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
    return items.slice(0, 6).map(item => ({
      kind,
      title: tag(item, "title"),
      link: tag(item, "link"),
      source: tag(item, "source"),
      pubDate: tag(item, "pubDate")
    })).filter(x => x.title);
  } catch {
    return [];
  }
}

export async function GET() {
  const rawDate = nextWeekday(1);
  const sdDate = nextWeekday(5);
  const results = [];
  for (const [kind,url] of SEARCHES) {
    results.push(...await headlines(kind,url));
  }

  return Response.json({
    updated_at: new Date().toISOString(),
    schedule: [
      { brand: "Raw", label: "Next Monday Night Raw", date: rawDate, setup_note: "Set expected appearances before the 4-hour deadline." },
      { brand: "SmackDown", label: "Next Friday Night SmackDown", date: sdDate, setup_note: "Set expected appearances before the 4-hour deadline." },
      { brand: "PLE", label: "Upcoming WWE PLE / Special Event", date: "Check source panel", setup_note: "Use official card/news sources before locking expectations." }
    ],
    headlines: results
  });
}