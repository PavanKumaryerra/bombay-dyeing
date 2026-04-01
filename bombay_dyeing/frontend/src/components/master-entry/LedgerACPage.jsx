import { useState } from 'react'
import { ChevronLeft, Shapes, X } from 'lucide-react'

const emptyForm = {
  accountName: '',
  trialBalanceGroup: '',
  city: '',
  openingBalance: '',
  openingType: 'Credit',
  closingBalance: '',
  closingType: 'Credit',
}

const initialRecords = [
  {
    id: 1,
    accountName: 'RAYON TEXTILES PVT LTD',
    trialBalanceGroup: 'Sundry Debtors - Domestic',
    city: 'MUMBAI',
    openingBalance: '125400.00',
    openingType: 'Credit',
    closingBalance: '125400.00',
    closingType: 'Credit',
  },
]

function LedgerACPage() {
  const [mode, setMode] = useState('ADD')
  const [showRecords, setShowRecords] = useState(false)
  const [records, setRecords] = useState(initialRecords)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleAdd = () => {
    setMode('ADD')
    setEditingId(null)
    setShowRecords(false)
    setFormData(emptyForm)
  }

  const handleSave = () => {
    const trimmedName = formData.accountName.trim()

    if (!trimmedName) {
      setMode('ADD')
      return
    }

    if (editingId) {
      setRecords((current) =>
        current.map((record) =>
          record.id === editingId ? { ...record, ...formData, accountName: trimmedName } : record,
        ),
      )
    } else {
      setRecords((current) => [
        ...current,
        {
          id: Date.now(),
          ...formData,
          accountName: trimmedName,
        },
      ])
    }

    setMode('RECORDS')
    setShowRecords(true)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const handleCancel = () => {
    setMode('VIEW')
    setEditingId(null)
    setFormData(emptyForm)
    setShowRecords(false)
  }

  const handleShowRecords = () => {
    setMode('RECORDS')
    setShowRecords(true)
  }

  const handleEditRecord = (record) => {
    setFormData({
      accountName: record.accountName,
      trialBalanceGroup: record.trialBalanceGroup,
      city: record.city,
      openingBalance: record.openingBalance,
      openingType: record.openingType,
      closingBalance: record.closingBalance,
      closingType: record.closingType,
    })
    setEditingId(record.id)
    setMode('EDIT')
    setShowRecords(false)
  }

  const handleAction = (label) => {
    if (label === 'Add') handleAdd()
    if (label === 'Edit') setMode('EDIT')
    if (label === 'Save') handleSave()
    if (label === 'Cancel') handleCancel()
    if (label === 'Records') handleShowRecords()
  }

  const primaryActionLabel = editingId ? 'Edit' : 'Add'
  const filteredRecords = records.filter((record) => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return true
    }

    return [record.accountName, record.trialBalanceGroup, record.city]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query))
  })

  return (
    <section className="ledger-page">
      <div className="ledger-screen">
        <div className="ledger-heading-row">
          <div>
            <h1 className="ledger-title mb-1">Ledger Account Creation</h1>
          </div>
          <span className="ledger-mode-badge">ACTIVE MODE: {mode}</span>
        </div>

        <div className="ledger-toolbar-card">
          <div className="ledger-toolbar-main">
            <div className="ledger-toolbar-heading">
              {editingId ? 'Edit Record' : 'Add Record'}
            </div>
          </div>

          <div className="ledger-toolbar ledger-toolbar-right">
            <button
              type="button"
              className="ledger-tool-btn ledger-tool-btn-primary"
              onClick={() => handleAction('Records')}
            >
              Records
            </button>
          </div>
        </div>

        {showRecords ? (
          <div className="ledger-form-card">
            <div className="records-header">
              <button
                type="button"
                className="records-back-btn"
                onClick={() => setShowRecords(false)}
              >
                <ChevronLeft size={14} strokeWidth={2.4} />
                Back
              </button>
              <div className="records-header-right">
                <input
                  type="search"
                  className="form-control records-search-input"
                  placeholder="Search records"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
                <span className="records-count">{records.length} records</span>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table records-table mb-0">
                <thead>
                  <tr>
                    <th>Account Name</th>
                    <th>Trail Balance Group</th>
                    <th>City</th>
                    <th>Opening Balance</th>
                    <th>Closing Balance</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>{record.accountName}</td>
                      <td>{record.trialBalanceGroup || '-'}</td>
                      <td>{record.city || '-'}</td>
                      <td>
                        {record.openingBalance || '0.00'} {record.openingType}
                      </td>
                      <td>
                        {record.closingBalance || '0.00'} {record.closingType}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleEditRecord(record)}
                        >
                          Edit
                        </button>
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
          <div className="ledger-form-card">
            <div className="ledger-form-grid">
              <div className="ledger-form-section ledger-form-section-wide">
                <label className="ledger-field-label">Account Name *</label>
                <input
                  type="text"
                  className="form-control ledger-line-input ledger-account-name"
                  placeholder="Enter account name"
                  value={formData.accountName}
                  onChange={handleChange('accountName')}
                />
              </div>

              <div className="ledger-form-section ledger-form-section-wide">
                <label className="ledger-field-label">Trial Balance Group</label>
                <div className="ledger-input-with-icon">
                  <input
                    type="text"
                    className="form-control ledger-line-input"
                    placeholder="Select trial balance group"
                    value={formData.trialBalanceGroup}
                    onChange={handleChange('trialBalanceGroup')}
                  />
                  <span className="ledger-inline-icon">
                    <Shapes size={14} strokeWidth={2.2} />
                  </span>
                </div>
              </div>

              <div className="ledger-form-section ledger-form-section-row">
                <div className="ledger-form-inline">
                  <label className="ledger-field-label">City</label>
                  <select
                    className="form-select ledger-select-input"
                    value={formData.city}
                    onChange={handleChange('city')}
                  >
                    <option value="">Select city</option>
                    <option value="MUMBAI">Mumbai</option>
                    <option value="PUNE">Pune</option>
                    <option value="SURAT">Surat</option>
                    <option value="AHMEDABAD">Ahmedabad</option>
                    <option value="DELHI">Delhi</option>
                  </select>
                </div>

                <div className="ledger-form-inline">
                  <label className="ledger-field-label">Opening Balance</label>
                  <div className="ledger-balance-row">
                    <input
                      type="text"
                      className="form-control ledger-line-input text-end"
                      placeholder="0.00"
                      value={formData.openingBalance}
                      onChange={handleChange('openingBalance')}
                    />
                    <select
                      className="form-select ledger-select-input"
                      value={formData.openingType}
                      onChange={handleChange('openingType')}
                    >
                      <option>Credit</option>
                      <option>Debit</option>
                    </select>
                  </div>
                </div>

                <div className="ledger-form-inline">
                  <label className="ledger-field-label">Closing Balance</label>
                  <div className="ledger-balance-row">
                    <input
                      type="text"
                      className="form-control ledger-line-input text-end"
                      placeholder="0.00"
                      value={formData.closingBalance}
                      onChange={handleChange('closingBalance')}
                    />
                    <select
                      className="form-select ledger-select-input"
                      value={formData.closingType}
                      onChange={handleChange('closingType')}
                    >
                      <option>Credit</option>
                      <option>Debit</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="ledger-form-footer">
              <button
                type="button"
                className="ledger-save-btn"
                onClick={() => handleAction('Save')}
              >
                {editingId ? 'Edit Record' : 'Add Record'}
              </button>
               <button
                type="button"
                className="ledger-cancel-btn"
                onClick={() => handleAction('Cancel')}
              >
                <X size={16} strokeWidth={2.25} />
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default LedgerACPage
