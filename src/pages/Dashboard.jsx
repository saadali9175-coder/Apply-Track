import { useMemo } from "react";
import { BriefcaseBusiness, Send, CalendarCheck, XCircle, CheckCircle2, ArrowUpRight, Plus } from "lucide-react";
import StatCard from "../components/StatCard";
import JobTable from "../components/JobTable";

export default function Dashboard({ jobs, onAdd, onEdit, onDelete }) {
  const counts = useMemo(() => ({
    total: jobs.length,
    applied: jobs.filter(j => j.status === "Applied").length,
    interview: jobs.filter(j => j.status === "Interview").length,
    rejected: jobs.filter(j => j.status === "Rejected").length,
    selected: jobs.filter(j => j.status === "Selected").length
  }), [jobs]);
  const recent = [...jobs].sort((a,b) => b.date.localeCompare(a.date)).slice(0, 5);
  const statuses = ["Applied", "Interview", "Assessment", "Selected", "Rejected"];
  const colors = { Applied: "#6d7ff2", Interview: "#d69a36", Assessment: "#8b6bd6", Selected: "#249b72", Rejected: "#d66c75" };

  return (
    <div className="page-content">
      <div className="welcome-row"><div><div className="eyebrow">TUESDAY, DECEMBER 22, 2026</div><h2>Good to see you, Saad <span className="wave">✦</span></h2><p>Here’s what’s happening with your job search today.</p></div><button className="button button-primary" onClick={onAdd}><Plus size={17}/> Add application</button></div>
      <section className="stats-grid">
        <StatCard label="Total applications" value={counts.total} detail="All tracked applications" icon={BriefcaseBusiness} tone="blue"/>
        <StatCard label="Applied" value={counts.applied} detail="Waiting for a response" icon={Send} tone="purple"/>
        <StatCard label="Interviews" value={counts.interview} detail="Opportunities in progress" icon={CalendarCheck} tone="orange"/>
        <StatCard label="Selected" value={counts.selected} detail="Offers received" icon={CheckCircle2} tone="green"/>
      </section>
      <div className="dashboard-grid">
        <section className="panel recent-panel">
          <div className="panel-heading"><div><h3>Recent applications</h3><p>Your latest job search activity</p></div><a className="text-link" href="/applications">View all <ArrowUpRight size={15}/></a></div>
          <JobTable jobs={recent} onEdit={onEdit} onDelete={onDelete} compact/>
        </section>
        <section className="panel overview-panel">
          <div className="panel-heading"><div><h3>Application overview</h3><p>Current status breakdown</p></div></div>
          <div className="donut-area">
            <div className="donut" style={{background: `conic-gradient(${statuses.map((s,i) => `${colors[s]} ${statuses.slice(0,i).reduce((sum,x) => sum + (counts[x.toLowerCase()] || jobs.filter(j => j.status === x).length),0) / Math.max(jobs.length,1)*100}% ${(statuses.slice(0,i+1).reduce((sum,x) => sum + jobs.filter(j => j.status === x).length,0) / Math.max(jobs.length,1)*100)}%`).join(", ")})`}}>
              <div><strong>{counts.total}</strong><small>Total</small></div>
            </div>
          </div>
          <div className="legend">{statuses.map(s => <div key={s}><span><i style={{background:colors[s]}}/>{s}</span><strong>{jobs.filter(j => j.status === s).length}</strong></div>)}</div>
          <div className="overview-note"><span className="note-spark">✦</span><span>Small steps add up. Keep applying and following up.</span></div>
        </section>
      </div>
      <section className="quick-tip"><div className="tip-badge">✦</div><div><strong>Make your next move count</strong><p>Keep your application notes updated so you’re ready when an opportunity moves forward.</p></div></section>
    </div>
  );
}
