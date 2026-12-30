import type { ReactNode } from "react";
import { SiteLink as Link } from "../ui/SiteLink";
import "./magazine.css";

export function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="journal">
      <header className="journal-header">
        <div className="journal-header-inner">
          <Link className="journal-brand" to="/" aria-label="최종택 프로필">JT<span>.</span></Link>
          <Link className="journal-nav" to="/blog">글과 기록</Link>
          <Link className="journal-profile" to="/">프로필 <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      {children}
      <footer className="journal-footer">
        <Link to="/">JT<span>.</span> 최종택</Link>
        <span>© {new Date().getFullYear()} Jongtaek Choi</span>
      </footer>
    </div>
  );
}

