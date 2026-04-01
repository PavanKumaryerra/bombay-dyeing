import { useMemo, useState } from 'react'
import {
  FilePenLine,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react'

const emptyForm = {
  narration: '',
  category: 'All Narrations',
}

const initialNarrations = [
  {
    id: '001',
    narration: 'Being cash paid for purchase of cotton fabric rolls from vendor.',
    lastModified: '24 Oct 2024, 14:22',
    category: 'All Narrations',
  },
  {
    id: '002',
    narration: 'Being cheque issued towards monthly electricity charges for factory unit 4.',
    lastModified: '22 Oct 2024, 09:15',
    category: 'Recently Used',
  },
  {
    id: '003',
    narration: 'Being sales commission paid to regional distributors for Q3 performance.',
    lastModified: '20 Oct 2024, 16:45',
    category: 'All Narrations',
  },
  {
    id: '004',
    narration: 'Being raw material transport charges paid via petty cash.',
    lastModified: '19 Oct 2024, 11:30',
    category: 'Archived',
  },
  {
    id: '005',
    narration: 'Being insurance premium paid for company warehouse fire safety policy.',
    lastModified: '15 Oct 2024, 17:05',
    category: 'All Narrations',
  },
  {
    id: '006',
    narration: 'Being staff welfare expenses incurred for annual health checkup camp.',
    lastModified: '12 Oct 2024, 14:00',
    category: 'Recently Used',
  },
  {
    id: '007',
    narration: 'Being office stationery items purchased from City Traders.',
    lastModified: '10 Oct 2024, 10:22',
    category: 'All Narrations',
  },
  {
    id: '008',
    narration: 'Being amount received from customer towards invoice #BD/2024/098.',
    lastModified: '08 Oct 2024, 15:45',
    category: 'Archived',
  },
]

const tabs = ['All Narrations', 'Recently Used', 'Archived']

function NarrationsPage() {
  const [records, setRecords] = useState(initialNarrations)
  const [activeTab, setActiveTab] = useState('All Narrations')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)

  const filteredRecords = useMemo(() => {
    if (activeTab === 'All Narrations') {
      return records
    }

    return records.filter((record) => record.category === activeTab)
  }, [activeTab, records])

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleAdd = () => {
    setEditingId(null)
    setFormData(emptyForm)
    setShowForm(true)
  }

  const handleEdit = (record) => {
    setEditingId(record.id)
    setFormData({
      narration: record.narration,
      category: record.category,
    })
    setShowForm(true)
  }

  const handleSave = () => {
    const trimmedNarration = formData.narration.trim()
    if (!trimmedNarration) return

    const payload = {
      id: editingId ?? String(records.length + 1).padStart(3, '0'),
      narration: trimmedNarration,
      lastModified: '01 Apr 2026, 12:00',
      category: formData.category,
    }

    if (editingId) {
      setRecords((current) =>
        current.map((record) => (record.id === editingId ? payload : record)),
      )
    } else {
      setRecords((current) => [payload, ...current])
    }

    setEditingId(null)
    setFormData(emptyForm)
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return (
    <section className="ledger-page narrations-page">
      <div className="narrations-screen">
        {showForm ? (
          <div className="narration-form-card">
            <div className="narration-form-header">
              <div className="narration-form-title-wrap">
                <span className="narration-form-icon">
                  <FilePenLine size={18} strokeWidth={2.2} />
                </span>
                <div>
                  <h1 className="narration-form-title mb-1">
                    {editingId ? 'Edit Narration' : 'Add Narration'}
                  </h1>
                  <div className="narration-form-subtitle">Master Entry</div>
                </div>
              </div>
            </div>

            <div className="narration-form-grid">
              <div className="narration-form-field">
                <label className="ledger-field-label">Narration Category</label>
                <select
                  className="form-select narration-form-input"
                  value={formData.category}
                  onChange={handleChange('category')}
                >
                  {tabs.map((tab) => (
                    <option key={tab}>{tab}</option>
                  ))}
                </select>
              </div>

              <div className="narration-form-field narration-form-field-wide">
                <label className="ledger-field-label">Narration Template</label>
                <textarea
                  className="form-control narration-form-textarea"
                  rows="6"
                  value={formData.narration}
                  onChange={handleChange('narration')}
                  placeholder="Enter narration template here..."
                />
              </div>
            </div>

            <div className="narration-form-actions">
              <button
                type="button"
                className="members-cancel-btn"
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                  setFormData(emptyForm)
                }}
              >
                Cancel
              </button>
              <button type="button" className="members-save-btn" onClick={handleSave}>
                {editingId ? 'Update Narration' : 'Save Narration'}
              </button>
            </div>
          </div>
        ) : (
          <div className="narrations-list-card">
            <div className="narrations-breadcrumb">Master Entry &gt; Narrations</div>

            <div className="narrations-header">
              <div className="narrations-title-wrap">
                <h1 className="narrations-title">Narrations List</h1>
                <span className="narrations-count-chip">{records.length} Active</span>
              </div>

              <button
                type="button"
                className="narrations-add-btn"
                onClick={handleAdd}
              >
                <Plus size={15} strokeWidth={2.3} />
                Add Narration
              </button>
            </div>

            <div className="narrations-toolbar">
              <div className="narrations-tabs">
                <span className="narrations-view-label">View:</span>
                {tabs.map((tab) => (
                  <button
                    type="button"
                    key={tab}
                    className={`narrations-tab ${activeTab === tab ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="narrations-toolbar-actions">
                <button type="button" className="narrations-icon-btn">
                  <Search size={14} strokeWidth={2.2} />
                </button>
                <button type="button" className="narrations-icon-btn">
                  <Printer size={14} strokeWidth={2.2} />
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table narrations-table mb-0">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Narration Template</th>
                    <th>Last Modified</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td className="narrations-id-cell">{record.id}</td>
                      <td>{record.narration}</td>
                      <td>{record.lastModified}</td>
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
                      <td colSpan="4" className="text-center text-muted py-4">
                        No narrations found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            <div className="narrations-footer">
              <span>
                Showing 1-{filteredRecords.length} of {records.length} entries
              </span>
              <div className="sales-records-pagination">
                <button type="button" className="sales-records-page-nav">
                  |&lt;
                </button>
                <button type="button" className="sales-records-page-nav">
                  &lt;
                </button>
                <button type="button" className="sales-records-page-number is-active">
                  1
                </button>
                <button type="button" className="sales-records-page-number">2</button>
                <button type="button" className="sales-records-page-nav">
                  &gt;
                </button>
                <button type="button" className="sales-records-page-nav">
                  &gt;|
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default NarrationsPage
