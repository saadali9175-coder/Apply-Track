import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyJob = {
  company: "", position: "", type: "Full-time", location: "",
  date: new Date().toISOString().slice(0, 10), salary: "", status: "Applied",
  website: "", description: "", notes: ""
};

export default function JobForm({ initialJob, onSave, onClose }) {
  const [form, setForm] = useState(initialJob || emptyJob);
  const [error, setError] = useState("");

  useEffect(() => setForm(initialJob || emptyJob), [initialJob]);

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.company.trim() || !form.position.trim() || !form.date) {
      setError("Company, job position and application date are required.");
      return;
    }
    if (form.website && !/^https?:\/\//i.test(form.website)) {
      setError("Company website must start with http:// or https://.");
      return;
    }
    onSave({ ...form, company: form.company.trim(), position: form.position.trim() });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="modal form-modal" role="dialog" aria-modal="true" aria-labelledby="job-form-title">
        <div className="modal-heading">
          <div><div className="eyebrow">APPLICATION DETAILS</div><h2 id="job-form-title">{initialJob ? "Edit application" : "Add new application"}</h2><p>Keep your job search organized.</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>Company name *<input value={form.company} onChange={e => update("company", e.target.value)} placeholder="e.g. Acme Technologies" autoFocus /></label>
            <label>Job position *<input value={form.position} onChange={e => update("position", e.target.value)} placeholder="e.g. Frontend Developer" /></label>
            <label>Job type<select value={form.type} onChange={e => update("type", e.target.value)}><option>Full-time</option><option>Internship</option><option>Contract</option><option>Part-time</option></select></label>
            <label>Location<input value={form.location} onChange={e => update("location", e.target.value)} placeholder="e.g. Hyderabad / Remote" /></label>
            <label>Application date *<input type="date" value={form.date} onChange={e => update("date", e.target.value)} /></label>
            <label>Salary (optional)<input value={form.salary} onChange={e => update("salary", e.target.value)} placeholder="e.g. ₹5 LPA" /></label>
            <label>Application status<select value={form.status} onChange={e => update("status", e.target.value)}><option>Applied</option><option>Interview</option><option>Assessment</option><option>Selected</option><option>Rejected</option></select></label>
            <label>Company website<input value={form.website} onChange={e => update("website", e.target.value)} placeholder="https://company.com" /></label>
            <label className="full-field">Job description<textarea rows="3" value={form.description} onChange={e => update("description", e.target.value)} placeholder="What will you be working on?" /></label>
            <label className="full-field">Notes<textarea rows="2" value={form.notes} onChange={e => update("notes", e.target.value)} placeholder="Interview date, follow-up reminders, or other notes..." /></label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-footer"><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">{initialJob ? "Save changes" : "Add application"}</button></div>
        </form>
      </section>
    </div>
  );
}
