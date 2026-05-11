"use client";
import { useEffect, useState } from "react";
import { GlobalMenu, PlayerBanner, AppHeader } from "../../lib/ui";

export default function GlobalNewsPage() {
  const [articles,setArticles] = useState([]);
  const [loading,setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const data = await fetch("/api/news").then(r=>r.json()).catch(()=>({articles:[]}));
    setArticles(data.articles || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const resources = [
    ["WWE.com", "Official results and champions", "https://www.wwe.com/"],
    ["WWE Superstars", "Roster and champion reference", "https://www.wwe.com/superstars"],
    ["CBS Sports WWE", "Major recaps and news", "https://www.cbssports.com/wwe/"],
    ["Wrestling Inc", "Detailed show coverage", "https://www.wrestlinginc.com/"],
    ["Ringside News", "Rumors/context", "https://www.ringsidenews.com/wwe-news/"],
    ["SmackDown Hotel", "Roster and ratings support", "https://www.thesmackdownhotel.com/roster/wwe/"]
  ];

  return (
    <main className="page">
      <PlayerBanner />
      <GlobalMenu />
      <AppHeader eyebrow="Global hub" title="News & Quick Reads">
        Review current WWE headlines before setting lineups, expected appearances, momentum, and commissioner scoring.
      </AppHeader>

      <section className="grid-3">
        <div className="news-item"><strong>Scoring Use</strong><p className="small">Use official results for points. Use recaps for context and momentum.</p></div>
        <div className="news-item"><strong>Rumor Use</strong><p className="small">Use rumors for planning only. Do not finalize scoring from rumors.</p></div>
        <div className="news-item"><strong>Weekly Setup</strong><p className="small">Check previews before locking who you expect on Raw or SmackDown.</p></div>
      </section>

      <section className="card" style={{marginTop:16}}>
        <strong>Latest Headlines</strong>
        <p className="small">Auto-refreshes from news feeds. These are quick reads, not automatic scoring.</p>
        <button onClick={load}>{loading ? "Loading..." : "Refresh News"}</button>
      </section>

      <section className="article-grid">
        {articles.map((a, idx) => (
          <div className="article-card" key={idx}>
            <div className="kicker">{a.category} · {a.source || "News"}</div>
            <strong>{a.title}</strong>
            <p className="small">{a.quick_read}</p>
            {a.link && <a className="small" href={a.link} target="_blank">Open source</a>}
          </div>
        ))}
      </section>

      <div className="section-title"><h2>Resource Board</h2><span className="badge">{resources.length}</span></div>
      <section className="list">
        {resources.map(r => (
          <a className="row resource-link" key={r[0]} href={r[2]} target="_blank">
            <span><strong>{r[0]}</strong><div className="small">{r[1]}</div></span>
            <span className="badge">Open</span>
          </a>
        ))}
      </section>
    </main>
  );
}