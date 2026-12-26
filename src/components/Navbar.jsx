import { Menu, Bell, Search } from "lucide-react";

export default function Navbar({ title, onMenu, search, onSearch, showSearch = false }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={21} /></button>
        <div><div className="eyebrow">WORKSPACE</div><h1>{title}</h1></div>
      </div>
      <div className="topbar-actions">
        {showSearch && <label className="top-search"><Search size={16} /><input value={search} onChange={e => onSearch(e.target.value)} placeholder="Search applications..." /></label>}
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
        <div className="avatar top-avatar">SA</div>
      </div>
    </header>
  );
}
