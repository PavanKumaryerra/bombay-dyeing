import { useState } from 'react'
import {
  BookOpen,
  CirclePlus,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Search,
  Shapes,
  Trash2,
  X,
} from 'lucide-react'

const emptyForm = {
  name: '',
  address: '',
  city: '',
  fax: '',
  phone: '',
  rcNo: '',
  mobile: '',
  cstNo: '',
  email: '',
  openingBalance: '',
  openingType: 'Credit',
  trailBalanceGroup: '',
  gstin: '',
  reference: '',
}

const initialRecords = [
  {
    id: 1,
    name: 'Rayon Textiles Pvt Ltd',
    address: 'Ring Road Textile Market',
    city: 'SURAT',
    fax: '0261-2223344',
    phone: '+91 261 2221',
    rcNo: 'RC-1098',
    mobile: '100',
    cstNo: 'CST-7788',
    email: 'purchase@rayontextiles.com',
    openingBalance: '50,000.00',
    openingType: 'Credit',
    trailBalanceGroup: 'Purchase Party',
    gstin: '24ABCDE1234F1Z5',
    reference: 'Preferred vendor',
  },
  {
    id: 2,
    name: 'Metro Yarn Traders',
    address: 'New Cloth Market, Station Road',
    city: 'MUMBAI',
    fax: '022-24554400',
    phone: '+91 22 2455',
    rcNo: 'RC-2241',
    mobile: '6644',
    cstNo: 'CST-4411',
    email: 'ops@metroyarn.in',
    openingBalance: '1,10,000.00',
    openingType: 'Debit',
    trailBalanceGroup: 'Purchase Party',
    gstin: '27BBBBB1111B2Z8',
    reference: 'Primary yarn supplier',
  },
]

function PurchasePartyPage() {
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

  const handleSave = () => {
    const trimmedName = formData.name.trim()

    if (!trimmedName) {
      setMode('ADD')
      return
    }

    if (editingId) {
      setRecords((current) =>
        current.map((record) =>
          record.id === editingId ? { ...record, ...formData, name: trimmedName } : record,
        ),
      )
    } else {
      setRecords((current) => [
        ...current,
        {
          id: Date.now(),
          ...formData,
          name: trimmedName,
        },
      ])
    }

    setMode('RECORDS')
    setShowRecords(true)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const handleCancel = () => {
    setMode('ADD')
    setEditingId(null)
    setShowRecords(false)
    setFormData(emptyForm)
  }

  const handleShowRecords = () => {
    setMode('RECORDS')
    setShowRecords(true)
  }

  const handleEditRecord = (record) => {
    setFormData({
      name: record.name,
      address: record.address,
      city: record.city,
      fax: record.fax,
      phone: record.phone,
      rcNo: record.rcNo,
      mobile: record.mobile,
      cstNo: record.cstNo,
      email: record.email,
      openingBalance: record.openingBalance,
      openingType: record.openingType,
      trailBalanceGroup: record.trailBalanceGroup,
      gstin: record.gstin,
      reference: record.reference,
    })
    setEditingId(record.id)
    setMode('EDIT')
    setShowRecords(false)
  }

  const handleDeleteRecord = (recordId) => {
    setRecords((current) => current.filter((record) => record.id !== recordId))
  }

  const filteredRecords = records.filter((record) => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return true
    }

    return [
      record.name,
      record.address,
      record.city,
      record.phone,
      record.mobile,
      record.gstin,
      record.trailBalanceGroup,
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query))
  })

  return (
    <section className="ledger-page">
      <div className="ledger-screen sales-party-screen">
        <div className="sales-party-header">
          <div>
            <h1 className="ledger-title mb-1 purchase-party-title">Purchase Party</h1>
          </div>
          <span className="ledger-mode-badge">ACTIVE MODE: {mode}</span>
        </div>

        <div className="sales-party-actions">
          <button
            type="button"
            className="sales-party-action-btn sales-party-action-btn-muted"
            onClick={handleShowRecords}
          >
            <BookOpen size={14} strokeWidth={2.2} />
            Records
          </button>
        </div>

        {showRecords ? (
          <div className="sales-records-card">
            <div className="sales-records-toolbar">
              <button
                type="button"
                className="sales-records-add-btn"
                onClick={() => {
                  setMode('ADD')
                  setEditingId(null)
                  setShowRecords(false)
                  setFormData(emptyForm)
                }}
              >
                <CirclePlus size={16} strokeWidth={2.3} />
                Add New Party
              </button>

              <div className="sales-records-toolbar-right">
                <span className="sales-records-count-label">
                  Displaying {filteredRecords.length} records
                </span>
                <div className="sales-records-search-wrap">
                  <span className="sales-records-search-icon">
                    <Search size={16} strokeWidth={2.2} />
                  </span>
                  <input
                    type="search"
                    className="form-control sales-records-search-input"
                    placeholder="Search purchase parties..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="table-responsive sales-records-table-wrap">
              <table className="table sales-records-table mb-0">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Address</th>
                    <th>City</th>
                    <th>Phone / Mobile</th>
                    <th>GSTIN</th>
                    <th>Opening Balance</th>
                    <th>Trail Balance Group</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <span className="sales-records-primary-text">{record.name}</span>
                      </td>
                      <td>{record.address || '-'}</td>
                      <td>{record.city || '-'}</td>
                      <td>
                        <div className="sales-records-stacked">
                          <span>{record.phone || '-'}</span>
                          <span>{record.mobile || '-'}</span>
                        </div>
                      </td>
                      <td>{record.gstin || '-'}</td>
                      <td>
                        <div className="sales-records-balance">
                          <span>{record.openingBalance || '0.00'}</span>
                          <span
                            className={`sales-records-badge ${
                              record.openingType === 'Debit'
                                ? 'sales-records-badge-debit'
                                : 'sales-records-badge-credit'
                            }`}
                          >
                            {record.openingType}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="sales-records-group-pill">
                          {record.trailBalanceGroup || '-'}
                        </span>
                      </td>
                      <td>
                        <div className="sales-records-actions">
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-edit-btn"
                            onClick={() => handleEditRecord(record)}
                          >
                            <Pencil size={15} strokeWidth={2.3} />
                          </button>
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-delete-btn"
                            onClick={() => handleDeleteRecord(record.id)}
                          >
                            <Trash2 size={15} strokeWidth={2.3} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        No matching records found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            <div className="sales-records-footer">
              <div className="sales-records-pagination">
                <button type="button" className="sales-records-page-nav">
                  <ChevronLeft size={14} strokeWidth={2.4} />
                  Previous
                </button>
                <button type="button" className="sales-records-page-number is-active">
                  1
                </button>
                <button type="button" className="sales-records-page-number">2</button>
                <button type="button" className="sales-records-page-number">3</button>
                <span className="sales-records-page-dots">...</span>
                <button type="button" className="sales-records-page-number">11</button>
                <button type="button" className="sales-records-page-nav">
                  Next
                  <ChevronRight size={14} strokeWidth={2.4} />
                </button>
              </div>

              <div className="sales-records-go-page">
                <span>Go To Page:</span>
                <span className="sales-records-go-input">1</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="ledger-form-card purchase-party-card">
            <div className="purchase-party-grid">
              <div className="purchase-row purchase-row-full">
                <label className="ledger-field-label">Name</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter purchase party name"
                  value={formData.name}
                  onChange={handleChange('name')}
                />
              </div>

              <div className="purchase-row purchase-row-full">
                <label className="ledger-field-label">Address</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter address"
                  value={formData.address}
                  onChange={handleChange('address')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">City</label>
                <select
                  className="form-select ledger-select-input"
                  value={formData.city}
                  onChange={handleChange('city')}
                >
                  <option value="">Select city</option>
                  <option value="SURAT">Surat</option>
                  <option value="MUMBAI">Mumbai</option>
                  <option value="AHMEDABAD">Ahmedabad</option>
                  <option value="DELHI">Delhi</option>
                  <option value="PUNE">Pune</option>
                </select>
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Fax</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter fax number"
                  value={formData.fax}
                  onChange={handleChange('fax')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Phone</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Rc. No.</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter RC number"
                  value={formData.rcNo}
                  onChange={handleChange('rcNo')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Mobile/Cell</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter mobile number"
                  value={formData.mobile}
                  onChange={handleChange('mobile')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Cst No.</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter CST number"
                  value={formData.cstNo}
                  onChange={handleChange('cstNo')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Email</label>
                <input
                  type="email"
                  className="form-control ledger-line-input"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange('email')}
                />
              </div>

              <div className="purchase-row purchase-row-half">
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

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">Trail Balance Group</label>
                <div className="ledger-input-with-icon">
                  <input
                    type="text"
                    className="form-control ledger-line-input"
                    placeholder="Select trail balance group"
                    value={formData.trailBalanceGroup}
                    onChange={handleChange('trailBalanceGroup')}
                  />
                  <span className="ledger-inline-icon">
                    <Shapes size={14} strokeWidth={2.2} />
                  </span>
                </div>
              </div>

              <div className="purchase-row purchase-row-half">
                <label className="ledger-field-label">GSTIN</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Enter GSTIN"
                  value={formData.gstin}
                  onChange={handleChange('gstin')}
                />
              </div>

              <div className="purchase-row purchase-row-full">
                <label className="ledger-field-label">Reference</label>
                <input
                  type="text"
                  className="form-control ledger-line-input"
                  placeholder="Add reference"
                  value={formData.reference}
                  onChange={handleChange('reference')}
                />
              </div>
            </div>

            <div className="ledger-form-footer">
              <button type="button" className="ledger-save-btn" onClick={handleSave}>
                {editingId ? 'Edit Record' : 'Add Record'}
              </button>
              <button type="button" className="ledger-cancel-btn" onClick={handleCancel}>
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

export default PurchasePartyPage
