import { ChevronRight } from 'lucide-react'

function DashboardCard({ title, description, action, icon: Icon, status, statusClass }) {
  return (
    <article className="card dashboard-card">
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-start justify-content-between mb-4">
          <div className="card-icon">{Icon ? <Icon size={16} strokeWidth={2} /> : null}</div>
          {status ? <span className={`status-pill ${statusClass}`}>{status}</span> : null}
        </div>

        <h3 className="mb-2">{title}</h3>
        <p className="mb-0">{description}</p>

        <a href="#" className="card-link mt-auto">
          <span>{action}</span>
          <ChevronRight size={14} strokeWidth={2.25} />
        </a>
      </div>
    </article>
  )
}

export default DashboardCard
