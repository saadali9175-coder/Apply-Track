import { NavLink } from "react-router-dom";
import { LayoutDashboard, BriefcaseBusiness, Settings, X, Layers3 } from "lucide-react";

export default function Sidebar({ open, onClose }) {
  const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/applications", label: "My Applications", icon: BriefcaseBusiness },
    { to: "/settings", label: "Settings", icon: Settings }
  ];

  return (
    <>
      {open && <button className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Layers3 size={21} /></div>
          <span>Apply<span className="brand-light">Track</span></span>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar"><X size={19} /></button>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <Icon size={18} strokeWidth={2} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon">✦</div>
            <strong>Keep moving forward</strong>
            <p>Every application is a step closer to your next opportunity.</p>
          </div>
          <div className="profile-mini">
            <div className="avatar">SA</div>
            <div><strong>Saad Ali</strong><small>Job seeker</small></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
    </>
  );
}
