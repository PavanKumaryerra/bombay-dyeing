import { useState } from 'react'
import {
  BookOpen,
  CirclePlus,
  ClipboardPlus,
  FilePlus2,
  Phone,
  Pencil,
  Search,
  Tag,
  Trash2,
  UserSquare2,
  X,
  ChevronLeft,
  ChevronRight,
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
    name: 'Bombay Retail House',
    address: 'Link Road Showroom, Andheri West',
    city: 'MUMBAI',
    fax: '022-24551122',
    phone: '+91 22 2673',
    rcNo: 'RC-2034',
    mobile: '4590',
    cstNo: 'CST-9021',
    email: 'sales@bombayretail.com',
    openingBalance: '450,000.00',
    openingType: 'Debit',
    trailBalanceGroup: 'Sundry Debtors',
    gstin: '27AAAAA0000A1Z5',
    reference: 'Premium retail client',
  },
  {
    id: 2,
    name: 'Metro Textiles Ltd',
    address: 'Plot 45, GIDC Estate',
    city: 'SURAT',
    fax: '0261-2994400',
    phone: '+91 261 289',
    rcNo: 'RC-2419',
    mobile: '4432',
    cstNo: 'CST-7781',
    email: 'ops@metrotextiles.com',
    openingBalance: '1,230,000.00',
    openingType: 'Credit',
    trailBalanceGroup: 'Sundry Debtors',
    gstin: '24BBBBB1111B2Z6',
    reference: 'High volume B2B account',
  },
  {
    id: 3,
    name: 'South Silk Emporium',
    address: '12/B MG Road',
    city: 'BENGALURU',
    fax: '080-22114400',
    phone: '+91 80 4456',
    rcNo: 'RC-3118',
    mobile: '7789',
    cstNo: 'CST-3319',
    email: 'accounts@southsilk.in',
    openingBalance: '0.00',
    openingType: 'Nil',
    trailBalanceGroup: 'Interstate Debtors',
    gstin: '29CCCCC2222C3Z7',
    reference: 'South zone client',
  },
  {
    id: 4,
    name: 'Heritage Fabrics Co.',
    address: 'Sadabazar Main St.',
    city: 'NEW DELHI',
    fax: '011-24551188',
    phone: '+91 11 2345',
    rcNo: 'RC-1661',
    mobile: '6789',
    cstNo: 'CST-5514',
    email: 'info@heritagefabrics.in',
    openingBalance: '89,450.00',
    openingType: 'Debit',
    trailBalanceGroup: 'Sundry Debtors',
    gstin: '07DDDDD3333D4Z8',
    reference: 'Northern region retailer',
  },
  {
    id: 5,
    name: 'Royal Weaves Outlet',
    address: 'Court Road, Civil Lines',
    city: 'LUDHIANA',
    fax: '0161-2244331',
    phone: '+91 161 500',
    rcNo: 'RC-4405',
    mobile: '1212',
    cstNo: 'CST-6645',
    email: 'admin@royalweaves.in',
    openingBalance: '2,450,000.00',
    openingType: 'Credit',
    trailBalanceGroup: 'Export Debtors',
    gstin: '03EEEEE4444E5Z9',
    reference: 'Premium export distributor',
  },
]

function SalesPartyPage() {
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

  const handleCreateEntry = () => {
    setMode('ADD')
    setEditingId(null)
    setShowRecords(false)
    setFormData(emptyForm)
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
      openingType:
        record.openingType === 'Nil' ? 'Credit' : record.openingType,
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
            <h1 className="ledger-title mb-1">Sale Party Master</h1>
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
          <button
            type="button"
            className="sales-party-action-btn sales-party-action-btn-primary"
            onClick={handleCreateEntry}
          >
            <FilePlus2 size={14} strokeWidth={2.2} />
            Create Entry
          </button>
        </div>

        {showRecords ? (
          <div className="sales-records-card">
            <div className="sales-records-toolbar">
              <button
                type="button"
                className="sales-records-add-btn"
                onClick={handleCreateEntry}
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
                    placeholder="Search sale parties..."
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
                                : record.openingType === 'Nil'
                                  ? 'sales-records-badge-neutral'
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
          <div className="sales-party-layout">
            <div className="sales-party-main">
              <section className="sales-party-panel">
                <div className="sales-party-panel-title">
                  <ClipboardPlus size={13} strokeWidth={2.2} />
                  <span>Core Identity</span>
                </div>

                <div className="purchase-party-grid">
                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Party Name *</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="Enter legal entity name"
                      value={formData.name}
                      onChange={handleChange('name')}
                    />
                  </div>

                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Address</label>
                    <textarea
                      className="form-control ledger-line-input sales-party-textarea"
                      placeholder="Street, Building, Area Details"
                      value={formData.address}
                      onChange={handleChange('address')}
                      rows="3"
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
                    <label className="ledger-field-label">Trail Balance Group</label>
                    <select
                      className="form-select ledger-select-input"
                      value={formData.trailBalanceGroup}
                      onChange={handleChange('trailBalanceGroup')}
                    >
                      <option value="">Select trial balance group</option>
                      <option value="Sundry Debtors">Sundry Debtors</option>
                      <option value="Sales Party">Sales Party</option>
                      <option value="Retail Customer">Retail Customer</option>
                    </select>
                  </div>
                </div>
              </section>

              <section className="sales-party-panel">
                <div className="sales-party-panel-title">
                  <Tag size={13} strokeWidth={2.2} />
                  <span>Financial & Tax Configuration</span>
                </div>

                <div className="purchase-party-grid">
                  <div className="purchase-row purchase-row-half">
                    <label className="ledger-field-label">GSTIN / Tax ID</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="27AAAAA0000A1Z5"
                      value={formData.gstin}
                      onChange={handleChange('gstin')}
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
                    <label className="ledger-field-label">Rc. No.</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="Enter RC number"
                      value={formData.rcNo}
                      onChange={handleChange('rcNo')}
                    />
                  </div>
                </div>
              </section>

              <div className="ledger-form-footer sales-party-footer">
                <button type="button" className="ledger-save-btn" onClick={handleSave}>
                  {editingId ? 'Edit Record' : 'Create Entry'}
                </button>
                <button type="button" className="ledger-cancel-btn" onClick={handleCancel}>
                  <X size={16} strokeWidth={2.25} />
                  Cancel
                </button>
              </div>
            </div>

            <aside className="sales-party-side">
              <section className="sales-party-panel">
                <div className="sales-party-panel-title">
                  <Phone size={13} strokeWidth={2.2} />
                  <span>Communication</span>
                </div>

                <div className="purchase-party-grid sales-party-side-grid">
                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Mobile / Cell</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="+91 00000 00000"
                      value={formData.mobile}
                      onChange={handleChange('mobile')}
                    />
                  </div>

                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Phone (Landline)</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="022-2200-XXXX"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                    />
                  </div>

                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control ledger-line-input"
                      placeholder="contact@party.com"
                      value={formData.email}
                      onChange={handleChange('email')}
                    />
                  </div>
                </div>
              </section>

              <section className="sales-party-panel">
                <div className="sales-party-panel-title">
                  <UserSquare2 size={13} strokeWidth={2.2} />
                  <span>Internal Tracking</span>
                </div>

                <div className="purchase-party-grid sales-party-side-grid">
                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Reference Person</label>
                    <input
                      type="text"
                      className="form-control ledger-line-input"
                      placeholder="Sales Agent / Partner"
                      value={formData.fax}
                      onChange={handleChange('fax')}
                    />
                  </div>

                  <div className="purchase-row purchase-row-full">
                    <label className="ledger-field-label">Internal Remarks</label>
                    <textarea
                      className="form-control ledger-line-input sales-party-textarea"
                      placeholder="Confidential notes regarding this party..."
                      value={formData.reference}
                      onChange={handleChange('reference')}
                      rows="4"
                    />
                  </div>
                </div>
              </section>

              <section className="sales-party-note-card">
                <p className="mb-0">
                  Ensure all mandatory fields are verified before saving. Records can
                  be modified via the Records button in the toolbar.
                </p>
              </section>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}

export default SalesPartyPage
