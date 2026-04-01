import { useMemo, useState } from 'react'
import {
  ChevronLeft,
  IdCard,
  Pencil,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  UserRoundPlus,
} from 'lucide-react'

const emptyMemberForm = {
  fullName: '',
  category: 'Platinum Dealer',
  address: '',
  city: '',
  smsAlertNo: '',
  alternatePhone: '',
}

const initialMembers = [
  {
    code: 'BD-2024-00124',
    fullName: 'JOHN DOE ENTERPRISE',
    category: 'Platinum Dealer',
    address: 'Building 7, Textile Estate',
    city: 'Mumbai',
    smsAlertNo: '+91 98765 43210',
    alternatePhone: '+91 99887 12340',
  },
]

function MembersPage() {
  const [members, setMembers] = useState(initialMembers)
  const [formData, setFormData] = useState(emptyMemberForm)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingCode, setEditingCode] = useState(null)
  const [showRecords, setShowRecords] = useState(false)

  const filteredMembers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return members
    }

    return members.filter((member) =>
      [member.code, member.fullName, member.city, member.smsAlertNo]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    )
  }, [members, searchTerm])

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleAdd = () => {
    setEditingCode(null)
    setFormData(emptyMemberForm)
    setShowRecords(false)
  }

  const handleSave = () => {
    const trimmedName = formData.fullName.trim()

    if (!trimmedName) {
      return
    }

    const code = editingCode ?? `BD-2024-${String(Date.now()).slice(-5)}`
    const payload = {
      code,
      ...formData,
      fullName: trimmedName.toUpperCase(),
    }

    if (editingCode) {
      setMembers((current) =>
        current.map((member) => (member.code === editingCode ? payload : member)),
      )
    } else {
      setMembers((current) => [payload, ...current])
    }

    setEditingCode(null)
    setFormData(emptyMemberForm)
    setShowRecords(false)
  }

  const handleEdit = (member) => {
    setEditingCode(member.code)
    setFormData({
      fullName: member.fullName,
      category: member.category,
      address: member.address,
      city: member.city,
      smsAlertNo: member.smsAlertNo,
      alternatePhone: member.alternatePhone,
    })
    setShowRecords(false)
  }

  const handleDelete = (code) => {
    setMembers((current) => current.filter((member) => member.code !== code))
  }

  return (
    <section className="ledger-page members-page">
      <div className="members-screen">
        <div className="members-header">
          <div>
            <h1 className="members-title mb-1">Member Registration</h1>
            <p className="members-subtitle mb-0">
              Create and manage premium textile membership accounts.
            </p>
          </div>

          <div className="members-header-actions">
            <button
              type="button"
              className="schemes-header-btn schemes-header-btn-muted"
              onClick={() => setShowRecords(true)}
            >
              <IdCard size={15} strokeWidth={2.2} />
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
              <div className="members-records-tools">
                <div className="schemes-search-wrap members-search-wrap">
                  <span className="schemes-search-icon">
                    <Search size={15} strokeWidth={2.2} />
                  </span>
                  <input
                    type="search"
                    className="form-control schemes-search-input"
                    placeholder="Search Members by Code or Name"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>
                <span className="records-count">{filteredMembers.length} records</span>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table members-table mb-0">
                <thead>
                  <tr>
                    <th>Member Code</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>City</th>
                    <th>Mobile Number</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member) => (
                    <tr key={member.code}>
                      <td className="members-code-cell">{member.code}</td>
                      <td>{member.fullName}</td>
                      <td>{member.category}</td>
                      <td>{member.city || '-'}</td>
                      <td>{member.smsAlertNo || '-'}</td>
                      <td>
                        <div className="sales-records-actions">
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-edit-btn"
                            onClick={() => handleEdit(member)}
                          >
                            <Pencil size={15} strokeWidth={2.3} />
                          </button>
                          <button
                            type="button"
                            className="sales-records-icon-btn sales-records-delete-btn"
                            onClick={() => handleDelete(member.code)}
                          >
                            <Trash2 size={15} strokeWidth={2.3} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredMembers.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No matching members found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
        <div className="members-layout">
          <div className="members-main">
            <section className="members-card">
              <div className="members-card-header">
                <div className="members-card-title">
                  <UserRoundPlus size={16} strokeWidth={2.2} />
                  <span>Member Profile</span>
                </div>
                <span className="members-code-chip">
                  MEMBER CODE:{editingCode ?? 'NEW-AUTO'}
                </span>
              </div>

              <div className="members-form-grid">
                <div className="members-field">
                  <label className="ledger-field-label">Full Member Name</label>
                  <input
                    type="text"
                    className="form-control members-input"
                    placeholder="e.g. Agarwal Textiles Ltd."
                    value={formData.fullName}
                    onChange={handleChange('fullName')}
                  />
                </div>

                <div className="members-field">
                  <label className="ledger-field-label">Category</label>
                  <select
                    className="form-select members-input"
                    value={formData.category}
                    onChange={handleChange('category')}
                  >
                    <option>Platinum Dealer</option>
                    <option>Gold Dealer</option>
                    <option>Retail Partner</option>
                  </select>
                </div>

                <div className="members-field members-field-wide">
                  <label className="ledger-field-label">Full Office Address</label>
                  <input
                    type="text"
                    className="form-control members-input"
                    placeholder="Building, Street, Area..."
                    value={formData.address}
                    onChange={handleChange('address')}
                  />
                </div>

                <div className="members-field">
                  <label className="ledger-field-label">City</label>
                  <input
                    type="text"
                    className="form-control members-input"
                    placeholder="Mumbai"
                    value={formData.city}
                    onChange={handleChange('city')}
                  />
                </div>

                <div className="members-field">
                  <label className="ledger-field-label">SMS Alert No.</label>
                  <input
                    type="text"
                    className="form-control members-input"
                    placeholder="+91 00000 00000"
                    value={formData.smsAlertNo}
                    onChange={handleChange('smsAlertNo')}
                  />
                </div>

                <div className="members-field">
                  <label className="ledger-field-label">Alternate Phone</label>
                  <input
                    type="text"
                    className="form-control members-input"
                    placeholder="Landline / Mobile"
                    value={formData.alternatePhone}
                    onChange={handleChange('alternatePhone')}
                  />
                </div>
              </div>

              <div className="members-form-actions">
                <button type="button" className="members-cancel-btn" onClick={() => {
                  setEditingCode(null)
                  setFormData(emptyMemberForm)
                }}>
                  Cancel
                </button>
                <button type="button" className="members-save-btn" onClick={handleSave}>
                  <Save size={15} strokeWidth={2.2} />
                  {editingCode ? 'Edit Member' : 'Save Member'}
                </button>
              </div>
            </section>
          </div>

          <aside className="members-side">
            <section className="members-help-card">
              <div className="members-help-title">Registration Help</div>
              <div className="members-help-box">
                Ensure all GSTIN linked names match the registration documents to avoid validation errors.
              </div>

              <div className="members-help-stat">
                <span>Last Member ID</span>
                <strong>BD-2024-0124</strong>
              </div>
              <div className="members-help-stat">
                <span>Active Members</span>
                <strong>1,402</strong>
              </div>

              <div className="members-help-note">
                <ShieldCheck size={14} strokeWidth={2.2} />
                Standard encryption active for PI data.
              </div>
            </section>
          </aside>
        </div>
        )}
      </div>
    </section>
  )
}

export default MembersPage
