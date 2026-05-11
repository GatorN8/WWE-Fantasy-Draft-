"use client";
import { useEffect, useState } from "react";
import { LeagueMenu, PlayerBanner, AppHeader } from "../../../../lib/ui";

export default function LeagueNewsPage({ params }) {
 const [articles,setArticles] = useState([]);
 const [loading,setLoading] = useState(true);

 async function load() {
   setLoading(true);
   const data = await fetch("/api/news").then(r=>r.json()).catch(()=>({articles:[]}));
   setArticles(data.articles || []);
   setLoading(false);
 }

 useEffect(() => { load(); }, []);

 const quickReads=[
  ["Official Results", "Use WWE.com for official scoring confirmation."],
  ["Major Recap", "Use CBS Sports for a clean summary of major show events."],
  ["Deep Recap", "Use Wrestling Inc for segment-by-segment context."],
  ["Rumor Check", "Use Ringside News for planning only, not final scoring."],
  ["Roster/Ratings", "Use WWE Superstars, SmackDown Hotel, and 2K ratings for roster tuning."],
  ["Upcoming Cards", "Use the cards page before weekly expected appearances."]
 ];

 return <main className="page">
  <PlayerBanner />
  <LeagueMenu id={params.leagueId}/>
  <AppHeader eyebrow="Commissioner hub" title="League News & Rumors">
    Quick-read panel for weekly scoring, champions, momentum, and expected appearances.
  </AppHeader>

  <section className="grid-3">{quickReads.map(q => <div className="news-item" key={q[0]}><strong>{q[0]}</strong><p className="small">{q[1]}</p></div>)}</section>

  <section className="card" style={{marginTop:16}}>
    <strong>Latest Headlines</strong>
    <p className="small">Use these for commissioner review before finalizing scores.</p>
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
 </main>;
}