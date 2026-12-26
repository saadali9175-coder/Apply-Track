export default function StatCard({ label, value, detail, icon: Icon, tone, trend }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-detail">{trend && <span className="trend">{trend}</span>}{detail}</div>
    </article>
  );
}
