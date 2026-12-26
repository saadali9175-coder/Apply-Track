import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, ExternalLink, MapPin, BriefcaseBusiness, CalendarDays, X } from "lucide-react";
import StatusBadge from "./StatusBadge";

function DetailModal({ job, onClose }) {
  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="modal detail-modal" role="dialog" aria-modal="true">
        <div className="modal-heading"><div><div className="eyebrow">APPLICATION OVERVIEW</div><h2>{job.position}</h2><p>{job.company}</p></div><button className="icon-button" onClick={onClose}><X size={20} /></button></div>
        <div className="detail-meta"><StatusBadge status={job.status} /><span><MapPin size={15}/>{job.location || "Location not added"}</span><span><BriefcaseBusiness size={15}/>{job.type}</span><span><CalendarDays size={15}/>{job.date}</span></div>
        {job.salary && <p><strong>Salary:</strong> {job.salary}</p>}
        <h3>Job description</h3><p className="detail-copy">{job.description || "No description added."}</p>
        <h3>Notes</h3><p className="detail-copy">{job.notes || "No notes added."}</p>
        {job.website && <a className="text-link" href={job.website} target="_blank" rel="noreferrer">Visit company website <ExternalLink size={14}/></a>}
        <div className="modal-footer"><button className="button button-primary" onClick={onClose}>Close</button></div>
      </section>
    </div>
  );
}

export default function JobTable({ jobs, onEdit, onDelete, compact = false }) {
  const [selected, setSelected] = useState(null);
  const [menuId, setMenuId] = useState(null);
  if (!jobs.length) return <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={24}/></div><h3>No applications found</h3><p>Add an application or adjust your search and filters.</p></div>;

  return (
    <>
      <div className="table-wrap">
        <table className="jobs-table">
          <thead><tr><th>COMPANY / ROLE</th><th>TYPE</th><th>DATE APPLIED</th><th>STATUS</th><th className="action-col">ACTIONS</th></tr></thead>
          <tbody>{jobs.map(job => (
            <tr key={job.id}>
              <td><button className="company-cell" onClick={() => setSelected(job)}><span className="company-logo">{job.company.slice(0, 1).toUpperCase()}</span><span><strong>{job.company}</strong><small>{job.position}</small></span></button></td>
              <td><span className="type-text">{job.type}</span><small className="mobile-location">{job.location}</small></td>
              <td className="date-cell">{new Date(`${job.date}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
              <td><StatusBadge status={job.status}/></td>
              <td className="action-col"><div className="action-menu-wrap"><button className="icon-button row-menu" aria-label={`Actions for ${job.company}`} onClick={() => setMenuId(menuId === job.id ? null : job.id)}><MoreHorizontal size={19}/></button>{menuId === job.id && <div className="action-menu"><button onClick={() => { setSelected(job); setMenuId(null); }}>View details</button><button onClick={() => { onEdit(job); setMenuId(null); }}><Pencil size={14}/> Edit</button><button className="danger-text" onClick={() => { onDelete(job); setMenuId(null); }}><Trash2 size={14}/> Delete</button></div>}</div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {selected && <DetailModal job={selected} onClose={() => setSelected(null)}/>}
    </>
  );
}
