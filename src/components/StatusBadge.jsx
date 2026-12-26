const statusClass = {
  Applied: "status-applied",
  Interview: "status-interview",
  Assessment: "status-assessment",
  Selected: "status-selected",
  Rejected: "status-rejected"
};

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${statusClass[status] || ""}`}>{status}</span>;
}
