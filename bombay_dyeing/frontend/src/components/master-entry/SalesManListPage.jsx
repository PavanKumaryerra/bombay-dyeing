import { useMemo, useState } from 'react'
import {
  BriefcaseBusiness,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Save,
  Trash2,
  UserPlus2,
  X,
} from 'lucide-react'

const divisionOptions = ['All Divisions', 'North', 'South', 'West']

const emptySalesmanForm = {
  name: '',
  employeeId: '',
  initials: '',
  division: 'North',
  generalSales: '',
  schemeSales: '',
  commission: '',
  incentive: '',
  target: '',
}

const initialSalesMen = [
  { id: 'BD-9042', name: 'Rajesh Kumar', initials: 'RK', generalSales: '12.50%', schemeSales: '4.20%', commission: '0.75%', incentive: 'Conveyance Allow.', target: '1,200,000', division: 'North' },
  { id: 'BD-8821', name: 'Amit Singh', initials: 'AS', generalSales: '15.00%', schemeSales: '2.10%', commission: '1.00%', incentive: 'Performance Bonus', target: '2,500,000', division: 'North' },
  { id: 'BD-9112', name: 'Priya Varma', initials: 'PV', generalSales: '10.75%', schemeSales: '5.80%', commission: '0.85%', incentive: 'Fixed Incentive', target: '950,000', division: 'South' },
  { id: 'BD-7742', name: 'Sanjay Mehta', initials: 'SM', generalSales: '18.20%', schemeSales: '3.50%', commission: '1.25%', incentive: 'Quaterly Bonus', target: '3,800,000', division: 'West' },
  { id: 'BD-6105', name: 'Deepak Nair', initials: 'DN', generalSales: '14.30%', schemeSales: '1.50%', commission: '0.60%', incentive: '-', target: '1,500,000', division: 'South' },
  { id: 'BD-7320', name: 'Karan Malhotra', initials: 'KM', generalSales: '11.90%', schemeSales: '2.95%', commission: '0.70%', incentive: 'Travel Allow.', target: '1,100,000', division: 'North' },
]

function SalesManListPage() {
  const [salesMen, setSalesMen] = useState(initialSalesMen)
  const [division, setDivision] = useState('All Divisions')
  const [showDivisionMenu, setShowDivisionMenu] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptySalesmanForm)

  const filteredSalesMen = useMemo(() => {
    if (division === 'All Divisions') {
      return salesMen
    }

    return salesMen.filter((item) => item.division === division)
  }, [division, salesMen])

  const handleFormChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleAdd = () => {
    setShowForm(true)
    setEditingId(null)
    setFormData(emptySalesmanForm)
  }

  const handleEdit = (id) => {
    const selected = salesMen.find((item) => item.id === id)
    if (!selected) return

    setEditingId(id)
    setShowForm(true)
    setFormData({
      name: selected.name,
      employeeId: selected.id,
      initials: selected.initials,
      division: selected.division,
      generalSales: selected.generalSales.replace('%', ''),
      schemeSales: selected.schemeSales.replace('%', ''),
      commission: selected.commission.replace('%', ''),
      incentive: selected.incentive,
      target: selected.target.replaceAll(',', ''),
    })
  }

  const handleDelete = (id) => {
    setSalesMen((current) => current.filter((item) => item.id !== id))
  }

  const handleSave = () => {
    const trimmedName = formData.name.trim()
    const trimmedId = formData.employeeId.trim()

    if (!trimmedName || !trimmedId) {
      return
    }

    const payload = {
      id: trimmedId,
      name: trimmedName,
      initials:
        formData.initials.trim() ||
        trimmedName
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase())
          .join(''),
      division: formData.division,
      generalSales: `${formData.generalSales || '0.00'}%`,
      schemeSales: `${formData.schemeSales || '0.00'}%`,
      commission: `${formData.commission || '0.00'}%`,
      incentive: formData.incentive.trim() || '-',
      target: formData.target.trim() || '0',
    }

    if (editingId) {
      setSalesMen((current) =>
        current.map((item) => (item.id === editingId ? payload : item)),
      )
    } else {
      setSalesMen((current) => [payload, ...current])
    }

    setShowForm(false)
    setEditingId(null)
    setFormData(emptySalesmanForm)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData(emptySalesmanForm)
  }

  return (
    <section className="ledger-page salesman-directory-page">
      <div className="salesman-directory">
        <div className="salesman-directory-header">
          <div>
            <h1 className="salesman-directory-title mb-1">Sales Man List</h1>
          </div>

          <div className="salesman-directory-actions">
            <div className="salesman-directory-stat">
              <span className="salesman-directory-stat-label">Total Personnel</span>
              <span className="salesman-directory-stat-value">{filteredSalesMen.length} Active</span>
            </div>

            <button type="button" className="salesman-directory-add-btn" onClick={handleAdd}>
              <UserPlus2 size={16} strokeWidth={2.2} />
              Add New Salesman
            </button>
          </div>
        </div>

        {showForm ? (
          <div className="salesman-form-card">
            <div className="salesman-form-header">
              <h2 className="salesman-form-title mb-0">
                {editingId ? 'Edit Salesman' : 'Add Salesman'}
              </h2>
            </div>

            <div className="salesman-form-grid">
              <div className="salesman-form-field">
                <label className="ledger-field-label">Salesman Name</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="Enter salesman name"
                  value={formData.name}
                  onChange={handleFormChange('name')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Employee ID</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="BD-0000"
                  value={formData.employeeId}
                  onChange={handleFormChange('employeeId')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Initials</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="RK"
                  value={formData.initials}
                  onChange={handleFormChange('initials')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Division</label>
                <select
                  className="form-select salesman-form-input"
                  value={formData.division}
                  onChange={handleFormChange('division')}
                >
                  {divisionOptions.filter((option) => option !== 'All Divisions').map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">General Sales (%)</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="0.00"
                  value={formData.generalSales}
                  onChange={handleFormChange('generalSales')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Scheme Sales (%)</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="0.00"
                  value={formData.schemeSales}
                  onChange={handleFormChange('schemeSales')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Commission (%)</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="0.00"
                  value={formData.commission}
                  onChange={handleFormChange('commission')}
                />
              </div>

              <div className="salesman-form-field">
                <label className="ledger-field-label">Monthly Target (INR)</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="0"
                  value={formData.target}
                  onChange={handleFormChange('target')}
                />
              </div>

              <div className="salesman-form-field salesman-form-field-wide">
                <label className="ledger-field-label">Other Incentives</label>
                <input
                  type="text"
                  className="form-control salesman-form-input"
                  placeholder="Conveyance Allowance / Bonus"
                  value={formData.incentive}
                  onChange={handleFormChange('incentive')}
                />
              </div>
            </div>

            <div className="salesman-form-actions">
              <button type="button" className="salesman-form-btn salesman-form-btn-primary" onClick={handleSave}>
                <Save size={15} strokeWidth={2.2} />
                Save Salesman
              </button>
              <button type="button" className="salesman-form-btn" onClick={handleCancel}>
                <X size={15} strokeWidth={2.2} />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="salesman-directory-toolbar">
              <div className="salesman-directory-filters">
                <div className="salesman-directory-filter-wrap">
                  <button
                    type="button"
                    className="salesman-directory-filter-btn"
                    onClick={() => setShowDivisionMenu((current) => !current)}
                  >
                    <BriefcaseBusiness size={15} strokeWidth={2.2} />
                    {division}
                    <ChevronDown size={15} strokeWidth={2.2} />
                  </button>

                  {showDivisionMenu ? (
                    <div className="salesman-directory-filter-menu">
                      {divisionOptions.map((option) => (
                        <button
                          type="button"
                          key={option}
                          className={`salesman-directory-filter-option ${
                            division === option ? 'is-active' : ''
                          }`}
                          onClick={() => {
                            setDivision(option)
                            setShowDivisionMenu(false)
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="salesman-directory-sort">
                  <span>Sort By:</span>
                  <button type="button" className="salesman-directory-sort-btn">
                    Target Achievement
                    <ChevronDown size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              <div className="salesman-directory-range">
                <span>
                  Showing 1-{filteredSalesMen.length} of {filteredSalesMen.length} records
                </span>
                <div className="salesman-directory-range-nav">
                  <button type="button" className="salesman-directory-nav-btn">
                    <ChevronLeft size={14} strokeWidth={2.4} />
                  </button>
                  <button type="button" className="salesman-directory-nav-btn">
                    <ChevronRight size={14} strokeWidth={2.4} />
                  </button>
                </div>
              </div>
            </div>

            <div className="salesman-directory-table-wrap">
              <table className="table salesman-directory-table mb-0">
                <thead>
                  <tr>
                    <th>Salesman Name</th>
                    <th>General Sales (%)</th>
                    <th>Scheme Sales (%)</th>
                    <th>Commission (%)</th>
                    <th>Other Incentives</th>
                    <th>Monthly Target (INR)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSalesMen.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="salesman-directory-person">
                          <span className="salesman-directory-avatar">{item.initials}</span>
                          <div>
                            <div className="salesman-directory-name">{item.name}</div>
                            <div className="salesman-directory-id">Emp ID: {item.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>{item.generalSales}</td>
                      <td>{item.schemeSales}</td>
                      <td>
                        <span className="salesman-directory-commission-pill">{item.commission}</span>
                      </td>
                      <td>{item.incentive}</td>
                      <td className="salesman-directory-target">{`Rs ${item.target}`}</td>
                      <td>
                        <div className="salesman-directory-row-actions">
                          <button type="button" className="salesman-directory-icon-btn is-edit" onClick={() => handleEdit(item.id)}>
                            <Pencil size={15} strokeWidth={2.3} />
                          </button>
                          <button type="button" className="salesman-directory-icon-btn is-delete" onClick={() => handleDelete(item.id)}>
                            <Trash2 size={15} strokeWidth={2.3} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default SalesManListPage
