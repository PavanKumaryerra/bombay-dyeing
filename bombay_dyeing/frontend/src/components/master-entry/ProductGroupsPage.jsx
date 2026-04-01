import { useMemo, useState } from 'react'
import {
  Pencil,
  Plus,
  Search,
  Shapes,
  Trash2,
} from 'lucide-react'

const initialGroups = [
  {
    id: '001',
    categoryName: 'ADITYA PAIRS',
    stockStatus: 'Stable',
    itemsCount: '142',
    department: 'Pairs',
    hsnCode: '6302',
    gstRate: '12',
    description: 'Premium textile pairs for regular showroom inventory.',
  },
  {
    id: '002',
    categoryName: 'ARAVIND PAIRS',
    stockStatus: 'Stable',
    itemsCount: '89',
    department: 'Pairs',
    hsnCode: '6302',
    gstRate: '12',
    description: 'Aravind branded pairs assortment for retailer orders.',
  },
  {
    id: '003',
    categoryName: 'BED SHEETS',
    stockStatus: 'Low Stock',
    itemsCount: '3,412',
    department: 'Bed & Linen',
    hsnCode: '6302',
    gstRate: '12',
    description:
      'Premium 100% cotton bed linen collection including single and double sheet sets.',
  },
  {
    id: '004',
    categoryName: 'COTTON SUITS',
    stockStatus: 'Stable',
    itemsCount: '567',
    department: 'Apparel',
    hsnCode: '6204',
    gstRate: '5',
    description: 'Cotton suit materials with seasonal color variants.',
  },
  {
    id: '005',
    categoryName: 'DESIGNER SAREES',
    stockStatus: 'Stable',
    itemsCount: '218',
    department: 'Sarees',
    hsnCode: '5007',
    gstRate: '12',
    description: 'Designer saree stock for premium showroom category.',
  },
]

const emptyForm = {
  id: '',
  categoryName: '',
  department: 'Bed & Linen',
  hsnCode: '',
  gstRate: '',
  description: '',
}

function ProductGroupsPage() {
  const [groups, setGroups] = useState(initialGroups)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedId, setSelectedId] = useState(initialGroups[0]?.id ?? null)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(emptyForm)

  const filteredGroups = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return groups
    }

    return groups.filter((group) =>
      [group.id, group.categoryName, group.stockStatus]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query)),
    )
  }, [groups, searchTerm])

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  const handleAdd = () => {
    setEditingId(null)
    setFormData({
      ...emptyForm,
      id: String(groups.length + 1).padStart(3, '0'),
    })
    setShowForm(true)
  }

  const handleEdit = () => {
    const selected = groups.find((group) => group.id === selectedId)
    if (!selected) return

    setEditingId(selected.id)
    setFormData({
      id: selected.id,
      categoryName: selected.categoryName,
      department: selected.department,
      hsnCode: selected.hsnCode,
      gstRate: selected.gstRate,
      description: selected.description,
    })
    setShowForm(true)
  }

  const handleRemove = () => {
    if (!selectedId) return

    const remaining = groups.filter((group) => group.id !== selectedId)
    setGroups(remaining)
    setSelectedId(remaining[0]?.id ?? null)
  }

  const handleSave = () => {
    const trimmedName = formData.categoryName.trim()
    if (!trimmedName) return

    const payload = {
      id: formData.id || String(Date.now()).slice(-3),
      categoryName: trimmedName.toUpperCase(),
      stockStatus: editingId ? 'Stable' : 'Stable',
      itemsCount: editingId
        ? groups.find((group) => group.id === editingId)?.itemsCount ?? '0'
        : '0',
      department: formData.department,
      hsnCode: formData.hsnCode,
      gstRate: formData.gstRate,
      description: formData.description,
    }

    if (editingId) {
      setGroups((current) =>
        current.map((group) => (group.id === editingId ? payload : group)),
      )
      setSelectedId(editingId)
    } else {
      setGroups((current) => [payload, ...current])
      setSelectedId(payload.id)
    }

    setShowForm(false)
    setEditingId(null)
    setFormData(emptyForm)
  }

  const selectedGroup = groups.find((group) => group.id === selectedId)

  return (
    <section className="ledger-page product-groups-page">
      <div className="product-groups-screen">
        {showForm ? (
          <div className="product-group-form-card">
            <div className="product-group-form-header">
              <div className="product-group-form-title-wrap">
                <span className="product-group-form-icon">
                  <Pencil size={18} strokeWidth={2.2} />
                </span>
                <div>
                  <h1 className="product-group-form-title mb-1">
                    {editingId ? 'Edit Product Group' : 'Add Product Group'}
                  </h1>
                  <div className="product-group-form-subtitle">
                    Master Data Management
                  </div>
                </div>
              </div>
            </div>

            <div className="product-group-form-grid">
              <div className="product-group-field">
                <label className="ledger-field-label">Group ID (Automated)</label>
                <input
                  type="text"
                  className="form-control product-group-input product-group-input-muted"
                  value={formData.id}
                  readOnly
                />
              </div>

              <div className="product-group-field">
                <label className="ledger-field-label">Category Name</label>
                <input
                  type="text"
                  className="form-control product-group-input"
                  value={formData.categoryName}
                  onChange={handleChange('categoryName')}
                />
              </div>

              <div className="product-group-field">
                <label className="ledger-field-label">Department</label>
                <select
                  className="form-select product-group-input"
                  value={formData.department}
                  onChange={handleChange('department')}
                >
                  <option>Bed & Linen</option>
                  <option>Pairs</option>
                  <option>Apparel</option>
                  <option>Sarees</option>
                </select>
              </div>

              <div className="product-group-field">
                <label className="ledger-field-label">HSN Code</label>
                <input
                  type="text"
                  className="form-control product-group-input"
                  value={formData.hsnCode}
                  onChange={handleChange('hsnCode')}
                />
              </div>

              <div className="product-group-field">
                <label className="ledger-field-label">GST Rate (%)</label>
                <input
                  type="text"
                  className="form-control product-group-input"
                  value={formData.gstRate}
                  onChange={handleChange('gstRate')}
                />
              </div>

              <div className="product-group-field product-group-field-wide">
                <label className="ledger-field-label">Description</label>
                <textarea
                  className="form-control product-group-textarea"
                  value={formData.description}
                  onChange={handleChange('description')}
                  rows="4"
                />
              </div>
            </div>

            <div className="product-group-form-actions">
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
              <button
                type="button"
                className="members-save-btn"
                onClick={handleSave}
              >
                {editingId ? 'Update Record' : 'Save Record'}
              </button>
            </div>
          </div>
        ) : (
          <div className="product-groups-list-card">
            <div className="product-groups-list-header">
              <div className="product-groups-list-title">
                <Shapes size={18} strokeWidth={2.1} />
                <span>Product Groups List</span>
              </div>
            </div>

            <div className="product-groups-toolbar">
              <div className="product-groups-search-wrap">
                <span className="product-groups-search-icon">
                  <Search size={15} strokeWidth={2.2} />
                </span>
                <input
                  type="search"
                  className="form-control product-groups-search-input"
                  placeholder="Search product categories..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>

              <div className="product-groups-total">
                Total Groups: {filteredGroups.length}
              </div>
            </div>

            <div className="table-responsive">
              <table className="table product-groups-table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Category Name</th>
                    <th>Stock Status</th>
                    <th>Items Count</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGroups.map((group) => (
                    <tr
                      key={group.id}
                      className={group.id === selectedId ? 'is-selected' : ''}
                      onClick={() => setSelectedId(group.id)}
                    >
                      <td className="product-groups-id">{group.id}</td>
                      <td>{group.categoryName}</td>
                      <td>
                        <span
                          className={`product-groups-status ${
                            group.stockStatus === 'Low Stock'
                              ? 'is-low'
                              : 'is-stable'
                          }`}
                        >
                          {group.stockStatus}
                        </span>
                      </td>
                      <td className="product-groups-count">{group.itemsCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="product-groups-footer">
              <div className="product-groups-actions">
                <button
                  type="button"
                  className="product-groups-action-btn is-primary"
                  onClick={handleAdd}
                >
                  <Plus size={15} strokeWidth={2.3} />
                  Add
                </button>
                <button
                  type="button"
                  className="product-groups-action-btn"
                  onClick={handleEdit}
                  disabled={!selectedGroup}
                >
                  <Pencil size={15} strokeWidth={2.3} />
                  Edit
                </button>
                <button
                  type="button"
                  className="product-groups-action-btn is-danger"
                  onClick={handleRemove}
                  disabled={!selectedGroup}
                >
                  <Trash2 size={15} strokeWidth={2.3} />
                  Remove
                </button>
              </div>

              <button type="button" className="product-groups-close-text">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductGroupsPage
