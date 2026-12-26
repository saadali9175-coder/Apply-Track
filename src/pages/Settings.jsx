import { useState } from "react";
import { Moon, Sun, UserRound, Database, Trash2 } from "lucide-react";

export default function Settings({ dark, setDark, onClear }) {
  const [name, setName] = useState("Saad Ali");
  return (
    <div className="page-content settings-page">
      <div className="welcome-row"><div><div className="eyebrow">PREFERENCES</div><h2>Settings</h2><p>Manage your profile and application preferences.</p></div></div>
      <section className="panel settings-panel">
        <div className="settings-section"><div className="settings-icon"><UserRound size={19}/></div><div className="settings-copy"><h3>Profile</h3><p>Update the name displayed in your workspace.</p><label className="settings-input">Display name<input value={name} onChange={e => setName(e.target.value)}/></label><small className="settings-hint">Profile name is currently a local display preference.</small></div></div>
        <div className="settings-section"><div className="settings-icon"><Moon size={19}/></div><div className="settings-copy"><h3>Appearance</h3><p>Choose the look that works best for you.</p><button className="button button-secondary theme-toggle" onClick={() => setDark(!dark)}>{dark ? <Sun size={16}/> : <Moon size={16}/>} Switch to {dark ? "light" : "dark"} mode</button></div></div>
        <div className="settings-section"><div className="settings-icon"><Database size={19}/></div><div className="settings-copy"><h3>Your data</h3><p>Your applications are saved in this browser using Local Storage.</p><button className="button button-danger-outline" onClick={onClear}><Trash2 size={15}/> Clear all application data</button></div></div>
      </section>
      <p className="settings-footnote">ApplyTrack · Your job search, organized.</p>
    </div>
  );
}
