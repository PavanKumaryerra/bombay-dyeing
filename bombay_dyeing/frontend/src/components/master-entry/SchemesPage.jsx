import { useState } from 'react'
import {
  BellRing,
  CalendarDays,
  ChevronLeft,
  Gift,
  MessageSquareText,
  Pencil,
  Plus,
  Save,
  Search,
  Settings2,
  Trash2,
  WalletCards,
  X,
} from 'lucide-react'

const emptySchemeForm = {
  schemeName: '',
  startDate: '',
  drawDate: '',
  installmentPeriod: 'Month',
  numberOfInstallments: '12',
  installmentAmount: '',
  totalAmount: '',
  collectionAccount: '',
  giftAccount: '',
  giftAmount: '2500',
  numberOfDraws: '3',
}

const initialSchemeRecords = [
  {
    id: 'SCH-2024-001',
    schemeName: 'Diwali Loom Premium Rewards 2024',
    startDate: '10-10-2024',
    drawDate: '15-12-2024',
    installmentPeriod: 'Month',
    numberOfInstallments: '12',
    installmentAmount: '5000',
    totalAmount: '60000',
    collectionAccount: 'Customer Collection A/c',
    giftAccount: 'Promotional Gift A/c',
    giftAmount: '2500',
    numberOfDraws: '3',
  },
]

function SchemesPage() {
  const [formData, setFormData] = useState(emptySchemeForm)
  const [mode, setMode] = useState('ADD')
  const [showRecords, setShowRecords] = useState(false)
  const [records, setRecords] = useState(initialSchemeRecords)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingId, setEditingId] = useState(null)

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleSave = () => {
    const trimmedName = formData.schemeName.trim()

    if (!trimmedName) {
      setMode('ADD')
      return
    }

    const payload = {
      id: editingId ?? `SCH-${Date.now()}`,
      ...formData,
      schemeName: trimmedName,
    }

    if (editingId) {
      setRecords((current) =>
        current.map((item) => (item.id === editingId ? payload : item)),
      )
    } else {
      setRecords((current) => [payload, ...current])
    }

    setMode('RECORDS')
    setShowRecords(true)
    setEditingId(null)
    setFormData(emptySchemeForm)
  }

  const handleCancel = () => {
    setFormData(emptySchemeForm)
    setMode('ADD')
    setEditingId(null)
    setShowRecords(false)
  }

  const handleShowAdd = () => {
    setFormData(emptySchemeForm)
    setMode('ADD')
    setEditingId(null)
    setShowRecords(false)
  }

  const handleShowRecords = () => {
    setMode('RECORDS')
    setShowRecords(true)
  }

  const handleEdit = (record) => {
    setFormData({
      schemeName: record.schemeName,
      startDate: record.startDate,
      drawDate: record.drawDate,
      installmentPeriod: record.installmentPeriod,
      numberOfInstallments: record.numberOfInstallments,
      installmentAmount: record.installmentAmount,
      totalAmount: record.totalAmount,
      collectionAccount: record.collectionAccount,
      giftAccount: record.giftAccount,
      giftAmount: record.giftAmount,
      numberOfDraws: record.numberOfDraws,
    })
    setEditingId(record.id)
    setMode('EDIT')
    setShowRecords(false)
  }

  const handleDelete = (recordId) => {
    setRecords((current) => current.filter((item) => item.id !== recordId))
  }

  const filteredRecords = records.filter((item) => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return true
    }

    return [item.schemeName, item.id, item.collectionAccount, item.giftAccount]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query))
  })

  return (
    <section className="ledger-page schemes-page">
      <div className="schemes-screen">
        <div className="schemes-header">
          <div>
            <h1 className="schemes-title mb-1">Scheme Master Entry</h1>
          </div>

          <div className="schemes-header-actions">
            <div className="schemes-search-wrap">
              <span className="schemes-search-icon">
                <Search size={15} strokeWidth={2.2} />
              </span>
              <input
                type="search"
                className="form-control schemes-search-input"
                placeholder="Search existing schemes..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              <span className="schemes-search-shortcut">Ctrl K</span>
            </div>

            <button type="button" className="schemes-header-btn schemes-header-btn-muted" onClick={handleShowAdd}>
              <Plus size={15} strokeWidth={2.3} />
              Add
            </button>
            <button type="button" className="schemes-header-btn schemes-header-btn-muted" onClick={handleShowRecords}>
              <WalletCards size={15} strokeWidth={2.2} />
              Records
            </button>
          </div>
        </div>

        {showRecords ? (
          <div className="schemes-records-card">
            <div className="schemes-records-toolbar">
              <button type="button" className="records-back-btn" onClick={() => setShowRecords(false)}>
                <ChevronLeft size={14} strokeWidth={2.4} />
                Back
              </button>
              <span className="records-count">{filteredRecords.length} records</span>
            </div>

            <div className="table-responsive">
              <table className="table sales-records-table mb-0">
                <thead>
                  <tr>
                    <th>Scheme Name</th>
                    <th>Entry ID</th>
                    <th>Starting Date</th>
                    <th>Draw Date</th>
                    <th>Total Amount</th>
                    <th>Gift Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <span className="sales-records-primary-text">{record.schemeName}</span>
                      </td>
                      <td>{record.id}</td>
                      <td>{record.startDate || '-'}</td>
                      <td>{record.drawDate || '-'}</td>
                      <td>{record.totalAmount || '0'}</td>
                      <td>{record.giftAmount || '0'}</td>
                      <td>
                        <div className="sales-records-actions">
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-edit-btn"
                            onClick={() => handleEdit(record)}
                          >
                            <Pencil size={15} strokeWidth={2.3} />
                          </button>
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-delete-btn"
                            onClick={() => handleDelete(record.id)}
                          >
                            <Trash2 size={15} strokeWidth={2.3} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        No matching records found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
        <div className="schemes-layout">
          <div className="schemes-main">
            <section className="schemes-card">
              <div className="schemes-card-header">
                <div className="schemes-card-title">
                  <Settings2 size={15} strokeWidth={2.2} />
                  <span>Scheme Definition</span>
                </div>
                <span className="schemes-entry-id">Entry ID: {editingId ?? 'SCH-2024-001'}</span>
              </div>

              <div className="schemes-form-grid">
                <div className="schemes-field schemes-field-wide">
                  <label className="ledger-field-label">Scheme Name</label>
                  <input
                    type="text"
                    className="form-control schemes-input"
                    placeholder="e.g., Diwali Loom Premium Rewards 2024"
                    value={formData.schemeName}
                    onChange={handleChange('schemeName')}
                  />
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Starting Date</label>
                  <div className="schemes-input-with-icon">
                    <span className="schemes-input-icon">
                      <CalendarDays size={15} strokeWidth={2.2} />
                    </span>
                    <input
                      type="text"
                      className="form-control schemes-input"
                      placeholder="dd-mm-yyyy"
                      value={formData.startDate}
                      onChange={handleChange('startDate')}
                    />
                  </div>
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Draw Date</label>
                  <div className="schemes-input-with-icon">
                    <span className="schemes-input-icon">
                      <CalendarDays size={15} strokeWidth={2.2} />
                    </span>
                    <input
                      type="text"
                      className="form-control schemes-input"
                      placeholder="dd-mm-yyyy"
                      value={formData.drawDate}
                      onChange={handleChange('drawDate')}
                    />
                  </div>
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Installment Period</label>
                  <div className="schemes-period-row">
                    <input
                      type="text"
                      className="form-control schemes-input schemes-period-count"
                      value="1"
                      readOnly
                    />
                    <select
                      className="form-select schemes-input"
                      value={formData.installmentPeriod}
                      onChange={handleChange('installmentPeriod')}
                    >
                      <option>Month</option>
                      <option>Week</option>
                    </select>
                  </div>
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Number Of Installments</label>
                  <input
                    type="text"
                    className="form-control schemes-input"
                    value={formData.numberOfInstallments}
                    onChange={handleChange('numberOfInstallments')}
                  />
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Installment Amount</label>
                  <input
                    type="text"
                    className="form-control schemes-input"
                    placeholder="Rs 5,000"
                    value={formData.installmentAmount}
                    onChange={handleChange('installmentAmount')}
                  />
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Total Amount</label>
                  <input
                    type="text"
                    className="form-control schemes-input schemes-total-amount"
                    placeholder="Rs 60,000"
                    value={formData.totalAmount}
                    onChange={handleChange('totalAmount')}
                  />
                </div>
              </div>
            </section>

            <section className="schemes-card">
              <div className="schemes-card-title">
                <WalletCards size={15} strokeWidth={2.2} />
                <span>Ledger Assignments</span>
              </div>

              <div className="schemes-form-grid">
                <div className="schemes-field">
                  <label className="ledger-field-label">Collection A/C</label>
                  <div className="schemes-input-with-icon right-icon">
                    <input
                      type="text"
                      className="form-control schemes-input"
                      placeholder="Select Ledger Account"
                      value={formData.collectionAccount}
                      onChange={handleChange('collectionAccount')}
                    />
                    <span className="schemes-input-icon">
                      <Search size={15} strokeWidth={2.2} />
                    </span>
                  </div>
                </div>

                <div className="schemes-field">
                  <label className="ledger-field-label">Gift A/C</label>
                  <div className="schemes-input-with-icon right-icon">
                    <input
                      type="text"
                      className="form-control schemes-input"
                      placeholder="Promotional Gift A/c"
                      value={formData.giftAccount}
                      onChange={handleChange('giftAccount')}
                    />
                    <span className="schemes-input-icon">
                      <Search size={15} strokeWidth={2.2} />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <div className="schemes-footer">
              <button type="button" className="schemes-footer-btn schemes-footer-btn-muted" onClick={handleCancel}>
                <X size={15} strokeWidth={2.3} />
                Cancel Entry
              </button>
              <button type="button" className="schemes-footer-btn schemes-footer-btn-primary" onClick={handleSave}>
                <Save size={15} strokeWidth={2.2} />
                Save Master Record
              </button>
            </div>
          </div>

          <aside className="schemes-side">
            <section className="schemes-side-card schemes-side-card-primary">
              <div className="schemes-side-card-title">
                <Gift size={15} strokeWidth={2.2} />
                <span>Reward Parameters</span>
              </div>

              <div className="schemes-side-metric">
                <span className="schemes-side-metric-label">Gift Amount</span>
                <div className="schemes-side-metric-value">Rs {formData.giftAmount}</div>
              </div>

              <div className="schemes-side-split">
                <div>
                  <span className="schemes-side-metric-label">Number Of Draws</span>
                  <div className="schemes-side-split-value">{formData.numberOfDraws}</div>
                </div>
                <div>
                  <span className="schemes-side-metric-label">Scheduled Reward Events</span>
                </div>
              </div>
            </section>

            <section className="schemes-side-card">
              <div className="schemes-notify-icon">
                <MessageSquareText size={22} strokeWidth={2.1} />
              </div>
              <div className="schemes-notify-title">Notify Stakeholders</div>
              <p className="schemes-notify-text">
                Instantly trigger SMS notifications to all eligible agents and customers about this scheme launch.
              </p>
              <button type="button" className="schemes-notify-btn">
                <BellRing size={15} strokeWidth={2.2} />
                Send Launch SMS
              </button>
            </section>

            <section className="schemes-side-card">
              <div className="schemes-status-row">
                <span className="schemes-status-label">Active Schemes</span>
                <span className="schemes-status-value">24</span>
              </div>
              <div className="schemes-status-row">
                <span className="schemes-status-label">Enrollment Goal</span>
                <span className="schemes-status-value">85%</span>
              </div>
              <div className="schemes-progress">
                <span className="schemes-progress-bar" />
              </div>
            </section>
          </aside>
        </div>
        )}
      </div>
    </section>
  )
}

export default SchemesPage
