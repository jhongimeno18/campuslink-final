import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { MODULES } from "../config";
const ICONS: Record<string, string> = { announcements: "▤", events: "▣", lost: "⌕", groups: "◎", tasks: "✓" };
export default function Layout({ email, isAdmin, children }: { email: string; isAdmin: boolean; children: ReactNode }) {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">CampusLink</div>
        <div className="tag">STUDENT CAMPUS HUB</div>
        <nav aria-label="Main">
          <NavLink to="/" end>⌂ Dashboard</NavLink>
          {MODULES.map((m) => <NavLink key={m.path} to={m.path}>{ICONS[m.col]} {m.name}</NavLink>)}
        </nav>
        <p className="who">{email}<br />{isAdmin ? "Admin" : "Student"}</p>
        <button className="secondary" onClick={() => signOut(auth)}>Sign out</button>
      </aside>
      <main>{children}<p className="subtitle">CampusLink Student Hub | Academic Demonstration</p></main>
    </div>
  );
}
