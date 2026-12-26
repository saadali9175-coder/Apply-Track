import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, Download, X } from "lucide-react";
import JobTable from "../components/JobTable";

export default function Applications({ jobs, onAdd, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [type, setType] = useState("All types");
  const [sort, setSort] = useState("newest");
  const filtered = useMemo(() => jobs.filter(job => {
    const query = search.toLowerCase();
    const matchesSearch = [job.company, job.position, job.location].some(v => (v || "").toLowerCase().includes(query));
    return matchesSearch && (status === "All statuses" || job.status === status) && (type === "All types" || job.type === type);
  }).sort((a,b) => sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)), [jobs, search, status, type, sort]);

  function exportCSV() {
    const columns = ["company","position","type","location","date","salary","status","website","description","notes"];
    const rows = [columns.join(","), ...filtered.map(job => columns.map(key => `"${String(job[key] ?? "").replaceAll('"','""')}"`).join(","))];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "applytrack-applications.csv"; link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="page-content">
      <div className="welcome-row"><div><div className="eyebrow">YOUR JOB SEARCH</div><h2>My Applications</h2><p>Track every opportunity from application to offer.</p></div><button className="button button-primary" onClick={onAdd}><Plus size={17}/> Add application</button></div>
      <section className="panel applications-panel">
        <div className="application-toolbar">
          <div className="toolbar-title"><h3>All applications <span className="count-pill">{filtered.length}</span></h3><p>Manage and organize your opportunities.</p></div>
          <button className="button button-secondary export-button" onClick={exportCSV}><Download size={16}/> Export CSV</button>
        </div>
        <div className="filters">
          <label className="filter-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role or location"/></label>
          <label className="select-filter"><SlidersHorizontal size={15}/><select value={status} onChange={e => setStatus(e.target.value)}><option>All statuses</option><option>Applied</option><option>Interview</option><option>Assessment</option><option>Selected</option><option>Rejected</option></select></label>
          <label className="select-filter"><select value={type} onChange={e => setType(e.target.value)}><option>All types</option><option>Full-time</option><option>Internship</option><option>Contract</option><option>Part-time</option></select></label>
          <label className="select-filter"><select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
          {(search || status !== "All statuses" || type !== "All types") && <button className="clear-filters" onClick={() => {setSearch("");setStatus("All statuses");setType("All types");}}><X size={14}/> Clear</button>}
        </div>
        <JobTable jobs={filtered} onEdit={onEdit} onDelete={onDelete}/>
      </section>
    </div>
  );
}
