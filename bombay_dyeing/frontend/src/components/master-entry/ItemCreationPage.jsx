import { useMemo, useState } from 'react'
import {
  Boxes,
  Pencil,
  Save,
  Search,
  Tag,
  Trash2,
  X,
} from 'lucide-react'

const emptyItemForm = {
  itemName: '',
  designPattern: '',
  colourShade: '',
  itemCode: '',
  productGroup: '',
  subGroup: '',
  itemType: 'Regular Stock',
  sizeDimensions: '',
  baseUnit: 'PCS',
  mrp: '',
  discountAmount: '',
  costPrice: '',
  taxRate: 'GST 5%',
  openingQty: '',
  minStockLevel: '',
  maxStockLevel: '',
  hsnCode: '',
}

const initialItems = [
  {
    id: 'BD-ITEM-001',
    itemName: 'Signature Gold 400TC Egyptian Cotton',
    designPattern: 'Floral Brocade',
    colourShade: 'Royal Blue',
    itemCode: 'BD-ITEM-001',
    productGroup: 'Bed Sheets',
    subGroup: 'Premium Cotton',
    itemType: 'Regular Stock',
    sizeDimensions: '108 x 108 inches',
    baseUnit: 'PCS',
    mrp: '3200',
    discountAmount: '250',
    costPrice: '2480',
    taxRate: 'GST 5%',
    openingQty: '8',
    minStockLevel: '10',
    maxStockLevel: '500',
    hsnCode: '6302',
  },
]

function ItemCreationPage() {
  const [formData, setFormData] = useState(emptyItemForm)
  const [records, setRecords] = useState(initialItems)
  const [showRecords, setShowRecords] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingId, setEditingId] = useState(null)

  const filteredRecords = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return records
    }

    return records.filter((item) =>
      [
        item.itemName,
        item.itemCode,
        item.productGroup,
        item.subGroup,
        item.hsnCode,
      ]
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

  const resetForm = () => {
    setFormData(emptyItemForm)
    setEditingId(null)
  }

  const handleSave = () => {
    const trimmedName = formData.itemName.trim()
    if (!trimmedName) return

    const generatedCode =
      formData.itemCode.trim() || `BD-ITEM-${String(records.length + 1).padStart(3, '0')}`

    const payload = {
      ...formData,
      itemName: trimmedName,
      itemCode: generatedCode,
      id: editingId ?? generatedCode,
    }

    if (editingId) {
      setRecords((current) =>
        current.map((item) => (item.id === editingId ? payload : item)),
      )
    } else {
      setRecords((current) => [payload, ...current])
    }

    resetForm()
    setShowRecords(true)
  }

  const handleEdit = (record) => {
    setFormData({
      itemName: record.itemName,
      designPattern: record.designPattern,
      colourShade: record.colourShade,
      itemCode: record.itemCode,
      productGroup: record.productGroup,
      subGroup: record.subGroup,
      itemType: record.itemType,
      sizeDimensions: record.sizeDimensions,
      baseUnit: record.baseUnit,
      mrp: record.mrp,
      discountAmount: record.discountAmount,
      costPrice: record.costPrice,
      taxRate: record.taxRate,
      openingQty: record.openingQty,
      minStockLevel: record.minStockLevel,
      maxStockLevel: record.maxStockLevel,
      hsnCode: record.hsnCode,
    })
    setEditingId(record.id)
    setShowRecords(false)
  }

  const handleDelete = (recordId) => {
    setRecords((current) => current.filter((item) => item.id !== recordId))
  }

  return (
    <section className="ledger-page item-creation-page">
      <div className="item-creation-screen">
        <div className="item-creation-header">
          <div className="item-creation-title-wrap">
            <span className="item-creation-title-icon">
              <Boxes size={18} strokeWidth={2.2} />
            </span>
            <div>
              <h1 className="item-creation-title mb-1">Item Master Entry</h1>
              <div className="item-creation-subtitle">
                Enterprise Resource Planning - Industrial Hub
              </div>
            </div>
          </div>

          <div className="item-creation-header-actions">
            <button
              type="button"
              className="item-creation-header-btn"
              onClick={() => setShowRecords(true)}
            >
              <Boxes size={15} strokeWidth={2.2} />
              View Records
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
                    placeholder="Search items..."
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
                    <th>Item Name</th>
                    <th>Item Code</th>
                    <th>Product Group</th>
                    <th>Sub Group</th>
                    <th>Type</th>
                    <th>MRP</th>
                    <th>Opening Qty</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <span className="sales-records-primary-text">{record.itemName}</span>
                      </td>
                      <td>{record.itemCode}</td>
                      <td>{record.productGroup || '-'}</td>
                      <td>{record.subGroup || '-'}</td>
                      <td>{record.itemType}</td>
                      <td>Rs {record.mrp || '0'}</td>
                      <td>{record.openingQty || '0'}</td>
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
                      <td colSpan="8" className="text-center text-muted py-4">
                        No matching items found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <>
            <section className="item-creation-card">
              <div className="item-creation-section-title">
                <span className="item-creation-section-bar" />
                <span>Basic Identification</span>
              </div>

              <div className="item-creation-grid">
                <div className="item-creation-field item-creation-field-wide">
                  <label className="ledger-field-label">Item Name *</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    placeholder="e.g., Signature Gold 400TC Egyptian Cotton"
                    value={formData.itemName}
                    onChange={handleChange('itemName')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Design / Pattern</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    placeholder="Floral Brocade"
                    value={formData.designPattern}
                    onChange={handleChange('designPattern')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Colour / Shade</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    placeholder="Royal Blue"
                    value={formData.colourShade}
                    onChange={handleChange('colourShade')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Item Code *</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    placeholder="BD-ITEM-001"
                    value={formData.itemCode}
                    onChange={handleChange('itemCode')}
                  />
                </div>
              </div>
            </section>

            <section className="item-creation-card">
              <div className="item-creation-section-title">
                <span className="item-creation-section-bar" />
                <span>Categorization & Units</span>
              </div>

              <div className="item-creation-grid">
                <div className="item-creation-field">
                  <label className="ledger-field-label">Product Group</label>
                  <select
                    className="form-select item-creation-input"
                    value={formData.productGroup}
                    onChange={handleChange('productGroup')}
                  >
                    <option value="">Select Group</option>
                    <option>Bed Sheets</option>
                    <option>Designer Sarees</option>
                    <option>Cotton Suits</option>
                    <option>Towels</option>
                  </select>
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Sub Group</label>
                  <select
                    className="form-select item-creation-input"
                    value={formData.subGroup}
                    onChange={handleChange('subGroup')}
                  >
                    <option value="">Select Sub Group</option>
                    <option>Premium Cotton</option>
                    <option>Printed</option>
                    <option>Export Quality</option>
                    <option>Retail Fast Moving</option>
                  </select>
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Type</label>
                  <select
                    className="form-select item-creation-input"
                    value={formData.itemType}
                    onChange={handleChange('itemType')}
                  >
                    <option>Regular Stock</option>
                    <option>Scheme Item</option>
                    <option>Made To Order</option>
                  </select>
                </div>

                <div className="item-creation-field item-creation-field-span-2">
                  <label className="ledger-field-label">Size / Dimensions</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    placeholder="108 x 108 inches"
                    value={formData.sizeDimensions}
                    onChange={handleChange('sizeDimensions')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Base Unit</label>
                  <select
                    className="form-select item-creation-input"
                    value={formData.baseUnit}
                    onChange={handleChange('baseUnit')}
                  >
                    <option>PCS</option>
                    <option>MTR</option>
                    <option>SET</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="item-creation-card item-creation-card-soft">
              <div className="item-creation-section-title">
                <span className="item-creation-section-bar" />
                <span>Pricing & Taxation</span>
              </div>

              <div className="item-creation-grid item-creation-grid-four">
                <div className="item-creation-field">
                  <label className="ledger-field-label">MRP (Incl. Tax)</label>
                  <div className="item-creation-input-prefix">
                    <span>Rs</span>
                    <input
                      type="text"
                      className="form-control item-creation-input"
                      value={formData.mrp}
                      onChange={handleChange('mrp')}
                    />
                  </div>
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Disc. Amount</label>
                  <div className="item-creation-input-prefix">
                    <span>Rs</span>
                    <input
                      type="text"
                      className="form-control item-creation-input"
                      value={formData.discountAmount}
                      onChange={handleChange('discountAmount')}
                    />
                  </div>
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Cost Price (CP)</label>
                  <div className="item-creation-input-prefix">
                    <span>Rs</span>
                    <input
                      type="text"
                      className="form-control item-creation-input"
                      value={formData.costPrice}
                      onChange={handleChange('costPrice')}
                    />
                  </div>
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Tax (GST %)</label>
                  <select
                    className="form-select item-creation-input"
                    value={formData.taxRate}
                    onChange={handleChange('taxRate')}
                  >
                    <option>GST 5%</option>
                    <option>GST 12%</option>
                    <option>GST 18%</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="item-creation-card">
              <div className="item-creation-section-title">
                <span className="item-creation-section-bar" />
                <span>Inventory Management</span>
              </div>

              <div className="item-creation-grid item-creation-grid-four">
                <div className="item-creation-field">
                  <label className="ledger-field-label">Opening Qty</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    value={formData.openingQty}
                    onChange={handleChange('openingQty')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Min Stock Lvl.</label>
                  <input
                    type="text"
                    className="form-control item-creation-input item-creation-input-alert"
                    value={formData.minStockLevel}
                    onChange={handleChange('minStockLevel')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">Max Stock Lvl.</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    value={formData.maxStockLevel}
                    onChange={handleChange('maxStockLevel')}
                  />
                </div>

                <div className="item-creation-field">
                  <label className="ledger-field-label">HSN Code</label>
                  <input
                    type="text"
                    className="form-control item-creation-input"
                    value={formData.hsnCode}
                    onChange={handleChange('hsnCode')}
                  />
                </div>
              </div>
            </section>

            <div className="item-creation-footer">
              <div className="item-creation-note">
                <Tag size={14} strokeWidth={2.2} />
                Mandatory field must be completed
              </div>

              <div className="item-creation-footer-actions">
                <button
                  type="button"
                  className="item-creation-footer-btn item-creation-footer-btn-muted"
                  onClick={resetForm}
                >
                  <X size={15} strokeWidth={2.2} />
                  Cancel
                </button>
                <button
                  type="button"
                  className="item-creation-footer-btn item-creation-footer-btn-primary"
                  onClick={handleSave}
                >
                  {editingId ? (
                    <>
                      <Pencil size={15} strokeWidth={2.2} />
                      Edit Item
                    </>
                  ) : (
                    <>
                      <Save size={15} strokeWidth={2.2} />
                      Save Item
                    </>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default ItemCreationPage
