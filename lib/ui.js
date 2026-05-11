"use client";
import Link from "next/link";
import { getDisplayName } from "./supabaseClient";
import { leagueMenu } from "./game";

export function PlayerBanner() {
  const name = typeof window !== "undefined" ? (getDisplayName() || "Player") : "Player";
  const initials = name.split(" ").map(x => x[0]).join("").slice(0,2).toUpperCase() || "P";
  return (
    <div className="banner">
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div className="avatar">{initials}</div>
        <div>
          <strong>{name}</strong>
          <div className="tiny">Fantasy owner profile</div>
        </div>
      </div>
      <Link className="badge" href="/login">Edit Name</Link>
    </div>
  );
}

export function GlobalMenu({ leagueId }) {
  const leagueLinks = leagueId ? leagueMenu(leagueId) : [];
  return (
    <div className="menu">
      <details>
        <summary style={{cursor:"pointer",fontWeight:900}}>☰ WWE Fantasy Menu</summary>
        <div className="menu-row">
          <Link href="/">Home</Link>
          <Link href="/leagues">Leagues</Link>
          <Link href="/news">News</Link>
          <Link href="/cards">Upcoming Cards</Link>
          <Link href="/login">Profile</Link>
          {leagueLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
      </details>
    </div>
  );
}

export function LeagueMenu({ id }) {
  return <GlobalMenu leagueId={id} />;
}

export function AppHeader({ eyebrow, title, children }) {
  return (
    <section className="hero">
      <div className="small">{eyebrow}</div>
      <h1 style={{margin:"8px 0 4px",fontSize:34,lineHeight:1.03}}>{title}</h1>
      {children && <div className="small">{children}</div>}
    </section>
  );
}