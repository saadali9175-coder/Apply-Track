import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ job, onConfirm, onCancel }) {
  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onCancel()}>
      <section className="modal confirm-modal" role="alertdialog" aria-modal="true">
        <div className="confirm-icon"><AlertTriangle size={22}/></div>
        <h2>Delete application?</h2>
        <p>This will permanently remove <strong>{job.company}</strong> — {job.position} from your tracker.</p>
        <div className="modal-footer"><button className="button button-secondary" onClick={onCancel}>Keep application</button><button className="button button-danger" onClick={onConfirm}>Delete</button></div>
      </section>
    </div>
  );
}
