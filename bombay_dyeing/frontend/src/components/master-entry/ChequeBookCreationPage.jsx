import { useMemo, useState } from 'react'
import {
  Building2,
  CalendarDays,
  Pencil,
  Search,
  Trash2,
  WalletCards,
  X,
} from 'lucide-react'

const emptyForm = {
  bankAccount: '',
  chequeNoFrom: '',
  chequeNoTo: '',
  leafCount: '',
  issueDate: '',
}

const initialRecords = [
  {
    id: 'CHQ-001',
    bankAccount: 'State Bank Of India - Current A/c',
    chequeNoFrom: '000001',
    chequeNoTo: '000050',
    leafCount: '50',
    issueDate: '04/01/2026',
  },
]

function ChequeBookCreationPage() {
  const [formData, setFormData] = useState(emptyForm)
  const [records, setRecords] = useState(initialRecords)
  const [showRecords, setShowRecords] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingId, setEditingId] = useState(null)

  const filteredRecords = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return records
    }

    return records.filter((record) =>
      [record.bankAccount, record.chequeNoFrom, record.chequeNoTo, record.issueDate]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    )
  }, [records, searchTerm])

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleReset = () => {
    setFormData(emptyForm)
    setEditingId(null)
  }

  const handleSave = () => {
    const fromValue = Number(formData.chequeNoFrom)
    const toValue = Number(formData.chequeNoTo)
    const leafCount =
      Number.isFinite(fromValue) && Number.isFinite(toValue) && toValue >= fromValue
        ? String(toValue - fromValue + 1)
        : formData.leafCount

    const payload = {
      id: editingId ?? `CHQ-${String(records.length + 1).padStart(3, '0')}`,
      ...formData,
      leafCount,
    }

    if (editingId) {
      setRecords((current) =>
        current.map((record) => (record.id === editingId ? payload : record)),
      )
    } else {
      setRecords((current) => [payload, ...current])
    }

    setFormData(emptyForm)
    setEditingId(null)
    setShowRecords(true)
  }

  return (
    <section className="ledger-page cheque-book-page">
      <div className="cheque-book-screen">
        <div className="cheque-book-header">
          <div>
            <h1 className="cheque-book-title mb-1">Cheque Book Creation</h1>
            <div className="cheque-book-subtitle">
              Industrial Ledger & Asset Management System
            </div>
          </div>

          <div className="cheque-book-header-actions">
            <button
              type="button"
              className="cheque-book-btn cheque-book-btn-header"
              onClick={() => setShowRecords(true)}
            >
              Records
            </button>
          </div>
        </div>

        {showRecords ? (
          <div className="sales-records-card">
            <div className="sales-records-toolbar">
              <button
                type="button"
                className="records-back-btn"
                onClick={() => setShowRecords(false)}
              >
                <X size={14} strokeWidth={2.3} />
                Back
              </button>

              <div className="sales-records-toolbar-right">
                <div className="sales-records-search-wrap">
                  <span className="sales-records-search-icon">
                    <Search size={15} strokeWidth={2.2} />
                  </span>
                  <input
                    type="search"
                    className="form-control sales-records-search-input"
                    placeholder="Search cheque books..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>
                <span className="records-count">
                  {filteredRecords.length} / {records.length} records
                </span>
              </div>
            </div>

            <div className="sales-records-table-wrap">
              <table className="table sales-records-table mb-0">
                <thead>
                  <tr>
                    <th>Bank Account</th>
                    <th>Cheque No From</th>
                    <th>Cheque No To</th>
                    <th>Leaf Count</th>
                    <th>Issue Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <span className="sales-records-primary-text">{record.bankAccount}</span>
                      </td>
                      <td>{record.chequeNoFrom}</td>
                      <td>{record.chequeNoTo}</td>
                      <td>{record.leafCount}</td>
                      <td>{record.issueDate || '-'}</td>
                      <td>
                        <div className="sales-records-actions">
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-edit-btn"
                            onClick={() => {
                              setFormData({
                                bankAccount: record.bankAccount,
                                chequeNoFrom: record.chequeNoFrom,
                                chequeNoTo: record.chequeNoTo,
                                leafCount: record.leafCount,
                                issueDate: record.issueDate,
                              })
                              setEditingId(record.id)
                              setShowRecords(false)
                            }}
                          >
                            <Pencil size={15} strokeWidth={2.3} />
                          </button>
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-delete-btn"
                            onClick={() =>
                              setRecords((current) =>
                                current.filter((item) => item.id !== record.id),
                              )
                            }
                          >
                            <Trash2 size={15} strokeWidth={2.3} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No matching records found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="cheque-book-card">
            <div className="cheque-book-grid">
              <div className="cheque-book-field cheque-book-field-wide">
                <label className="ledger-field-label">Bank Account</label>
                <div className="cheque-book-input-wrap">
                  <span className="cheque-book-input-icon">
                    <Building2 size={15} strokeWidth={2.2} />
                  </span>
                  <select
                    className="form-select cheque-book-input cheque-book-input-select"
                    value={formData.bankAccount}
                    onChange={handleChange('bankAccount')}
                  >
                    <option value="">Search and select bank account...</option>
                    <option>State Bank Of India - Current A/c</option>
                    <option>HDFC Bank - Corporate A/c</option>
                    <option>ICICI Bank - Operating A/c</option>
                  </select>
                </div>
              </div>

              <div className="cheque-book-field">
                <label className="ledger-field-label">Cheque No From</label>
                <div className="cheque-book-input-wrap">
                  <span className="cheque-book-input-icon">
                    <WalletCards size={15} strokeWidth={2.2} />
                  </span>
                  <input
                    type="text"
                    className="form-control cheque-book-input"
                    placeholder="000001"
                    value={formData.chequeNoFrom}
                    onChange={handleChange('chequeNoFrom')}
                  />
                </div>
              </div>

              <div className="cheque-book-field">
                <label className="ledger-field-label">Cheque No To</label>
                <div className="cheque-book-input-wrap">
                  <span className="cheque-book-input-icon">
                    <WalletCards size={15} strokeWidth={2.2} />
                  </span>
                  <input
                    type="text"
                    className="form-control cheque-book-input"
                    placeholder="000050"
                    value={formData.chequeNoTo}
                    onChange={handleChange('chequeNoTo')}
                  />
                </div>
              </div>

              <div className="cheque-book-field">
                <label className="ledger-field-label">Leaf Count</label>
                <input
                  type="text"
                  className="form-control cheque-book-input cheque-book-input-muted"
                  placeholder="50 Leaves"
                  value={formData.leafCount}
                  onChange={handleChange('leafCount')}
                />
              </div>

              <div className="cheque-book-field">
                <label className="ledger-field-label">Issue Date</label>
                <div className="cheque-book-input-wrap cheque-book-input-wrap-right">
                  <input
                    type="text"
                    className="form-control cheque-book-input"
                    placeholder="mm/dd/yyyy"
                    value={formData.issueDate}
                    onChange={handleChange('issueDate')}
                  />
                  <span className="cheque-book-input-icon">
                    <CalendarDays size={15} strokeWidth={2.2} />
                  </span>
                </div>
              </div>
            </div>

            <div className="cheque-book-actions">
              <button
                type="button"
                className="cheque-book-btn cheque-book-btn-muted"
                onClick={handleReset}
              >
                <X size={15} strokeWidth={2.2} />
                Close
              </button>
              <button
                type="button"
                className="cheque-book-btn cheque-book-btn-primary"
                onClick={handleSave}
              >
                {editingId ? 'Edit Entry' : 'Save Entry'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ChequeBookCreationPage
