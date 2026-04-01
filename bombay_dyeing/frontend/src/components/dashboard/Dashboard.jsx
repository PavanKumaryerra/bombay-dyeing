import { useState } from 'react'
import {
  BadgeIndianRupee,
  Bell,
  BookOpenText,
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  HandCoins,
  LayoutGrid,
  PackageSearch,
  ReceiptIndianRupee,
  ScanSearch,
  Search,
  TrendingUp,
  TriangleAlert,
  Users,
} from 'lucide-react'
import DashboardCard from './DashboardCard'
import LedgerACPage from '../master-entry/LedgerACPage'
import PurchasePartyPage from '../master-entry/PurchasePartyPage'
import SalesPartyPage from '../master-entry/SalesPartyPage'
import SalesManListPage from '../master-entry/SalesManListPage'
import SchemesPage from '../master-entry/SchemesPage'
import MembersPage from '../master-entry/MembersPage'
import ProductGroupsPage from '../master-entry/ProductGroupsPage'
import ItemCreationPage from '../master-entry/ItemCreationPage'
import ChequeBookCreationPage from '../master-entry/ChequeBookCreationPage'
import NarrationsPage from '../master-entry/NarrationsPage'

const modules = [
  'Master Entry',
  'Daily Entry',
  'Reports',
  'SMS & Reminders',
  'Settings',
  'Window',
]

const masterEntryOptions = [
  { label: 'Ledger A/C', view: 'ledger-ac' },
  { label: 'Trail Balance Groups' },
  { label: 'Purchase Party', view: 'purchase-party' },
  { label: 'Sale Party', view: 'sales-party' },
  { label: 'SalesMan', view: 'salesman-list' },
  { label: 'Schemes', view: 'schemes' },
  { label: 'MEMBERS', view: 'members', shortcut: 'Ctrl+M' },
  { label: 'Product Groups', view: 'product-groups' },
  { label: 'Sub Groups' },
  { label: 'Item Creation', view: 'item-creation', shortcut: 'Ctrl+I' },
  { label: 'Cheque Book Creation', view: 'cheque-book-creation' },
  { label: 'Narations', view: 'narrations' },
  { label: 'Remainders' },
]

const purchaseOptions = [
  { label: 'Purchase Invoice', shortcut: 'F1' },
  { label: 'Purchase Return', shortcut: 'Ctrl+F1' },
  { label: 'Purchase DC' },
  { label: 'Debit Note' },
  { label: 'Stock Conversion' },
  { label: 'Invoice Due Clearance' },
  { label: 'Purchase Order' },
]

const dailyEntryOptions = [
  { label: 'Purchases', children: purchaseOptions },
  { label: 'Sale Bill', shortcut: 'F2' },
  { label: 'TAX INVOICE', shortcut: 'Ctrl+F2' },
  { label: 'Sale Return' },
  { label: 'Sale DC' },
  { label: 'Scheme Joining' },
  { label: 'Installment Entry', shortcut: 'F6' },
  { label: 'Installment' },
  { label: 'Draw Winner' },
  { label: 'Scheme Discontinuation' },
  { label: 'Cr/Dr Note Issue' },
  { label: 'Cr/Dr Note Receive' },
  { label: 'Receipts Voucher', shortcut: 'F3' },
  { label: 'Payments Voucher', shortcut: 'F4' },
  { label: 'Journals', shortcut: 'F5' },
  { label: 'Cheques Clearance' },
  { label: 'Quotation/Estimation' },
  { label: 'Labels' },
  { label: 'Stock Verification' },
  { label: 'Orders' },
  { label: 'Daily Comparison' },
]

const schemeOptions = [
  { label: 'Scheme Joining Register' },
  { label: 'Installment Receipt Register' },
  { label: 'Installment Dues' },
  { label: 'Members List' },
]

const reportOptions = [
  { label: 'Purchase Register' },
  { label: 'Invoices List (Dues)' },
  { label: 'Daily Summary' },
  { label: 'Sales', marker: '>' },
  { label: 'Dc Book(Sales)' },
  { label: 'Dc Book (Purchases)' },
  { label: 'Schemes', children: schemeOptions },
  { label: 'Stock Report', shortcut: 'Ctrl+K' },
  { label: 'Stock Register' },
  { label: 'Stock Conversion' },
  { label: 'Day Book', shortcut: 'Ctrl+D' },
  { label: 'Ledger A/C', shortcut: 'Ctrl+L' },
  { label: 'Trail Balance' },
  { label: 'Balance Sheet' },
  { label: 'Open TB' },
  { label: 'Intrest Calculation' },
  { label: 'Cheque List' },
  { label: 'GST Sales Report' },
]

const cards = [
  {
    title: 'Your current items',
    description:
      'Overview of top-performing stock categories and textile variants.',
    action: 'View Details',
    icon: LayoutGrid,
    status: 'Healthy',
    statusClass: 'bg-success-subtle text-success',
  },
  {
    title: 'Salesman Attendance',
    description: 'Daily login tracking and field presence metric.',
    action: 'View Details',
    icon: CalendarClock,
  },
  {
    title: 'Stock Monitoring',
    description: 'Live inventory count and warehouse synchronization status.',
    action: 'View Details',
    icon: PackageSearch,
  },
  {
    title: 'Active Schemes',
    description: 'Promotional offers, discounts, and corporate vouchers.',
    action: 'View Details',
    icon: BadgeIndianRupee,
  },
  {
    title: 'Recent Bills',
    description: 'Comprehensive audit log of the latest showroom transactions.',
    action: 'View Details',
    icon: FileText,
  },
  {
    title: "Today's Sales Summary",
    description: 'Real-time consolidated revenue and volume analytics.',
    action: 'View Details',
    icon: ReceiptIndianRupee,
  },
  {
    title: 'Salesman Performance',
    description: 'Individual target tracking versus actual achievement metrics.',
    action: 'View Details',
    icon: TrendingUp,
  },
  {
    title: 'Stock Alerts',
    description: 'Low stock identifiers requiring urgent replenishment.',
    action: 'Resolve Now',
    icon: TriangleAlert,
    status: 'Critical',
    statusClass: 'bg-danger-subtle text-danger',
  },
  {
    title: 'Outstanding Payments',
    description: 'Receivables management from bulk B2B and corporate orders.',
    action: 'View Details',
    icon: HandCoins,
  },
  {
    title: 'Customer Insights',
    description: 'Loyalty purchase patterns and showroom demographic data.',
    action: 'View Details',
    icon: Users,
  },
  {
    title: 'Returns / Damages',
    description: 'Processing workflow for textile defects and customer exchange.',
    action: 'View Details',
    icon: ScanSearch,
  },
  {
    title: 'Order Tracking',
    description: 'Inbound logistics monitoring from Bombay Dyeing mills to store.',
    action: 'View Details',
    icon: ClipboardList,
  },
  {
    title: 'Daily Expenses',
    description: 'Petty cash management and showroom maintenance expenditure.',
    action: 'View Details',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Profit Overview',
    description: 'Gross margin analysis broken down by specific fabric categories.',
    action: 'View Details',
    icon: BookOpenText,
  },
  {
    title: 'Notifications / Alerts',
    description: 'Critical system updates and important corporate circulars.',
    action: 'View Details',
    icon: Bell,
  },
]

function DropdownList({ items, menuKey, openSubmenu, setOpenSubmenu }) {
  return items.map((option, index) => {
    const submenuKey = `${menuKey}-${index}`

    return (
      <div
        className="module-dropdown-item-wrap"
        key={option.label}
        onMouseEnter={(event) => {
          if (!option.children) {
            setOpenSubmenu(null)
            return
          }

          const dropdownRoot = event.currentTarget.closest('.module-dropdown')
          const itemRect = event.currentTarget.getBoundingClientRect()
          const rootRect = dropdownRoot.getBoundingClientRect()

          setOpenSubmenu({
            key: submenuKey,
            items: option.children,
            top: itemRect.top - rootRect.top,
            left: itemRect.right - rootRect.left + 6,
          })
        }}
      >
        <button type="button" className="module-dropdown-item">
          <span>{option.label}</span>
          {option.children ? (
            <span className="master-shortcut">
              <ChevronRight size={14} strokeWidth={2.25} />
            </span>
          ) : option.shortcut ? (
            <span className="master-shortcut">{option.shortcut}</span>
          ) : option.marker ? (
            <span className="master-shortcut">
              <ChevronRight size={14} strokeWidth={2.25} />
            </span>
          ) : null}
        </button>

      </div>
    )
  })
}

function Dashboard() {
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const [activeView, setActiveView] = useState('dashboard')
  const [openMenu, setOpenMenu] = useState(null)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container-fluid px-3 px-lg-4">
          <div className="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between">
            <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 gap-lg-4">
              <button
                type="button"
                className="brand brand-button fw-bold py-3"
                onClick={() => {
                  setActiveView('dashboard')
                  setOpenMenu(null)
                  setOpenSubmenu(null)
                }}
              >
                <img src="/image%202.png" alt="Bombay Dyeing logo" className="brand-logo" />
              </button>

              <nav className="module-nav d-flex align-items-center">
                {modules.map((module) =>
                  module === 'Master Entry' ? (
                    <div
                      className={`module-dropdown ${openMenu === 'master' ? 'is-open' : ''}`}
                      key={module}
                      onMouseEnter={() => setOpenMenu('master')}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <a href="#" className="module-link">
                        {module}
                        <span className="module-caret" aria-hidden="true">
                          <ChevronDown size={14} strokeWidth={2.4} />
                        </span>
                      </a>

                      <div className="module-dropdown-menu">
                        <div className="module-dropdown-title">Financial A/Cs</div>
                        {masterEntryOptions.map((option) => (
                          <button
                            type="button"
                            className="module-dropdown-item"
                            key={option.label}
                            onClick={() => {
                              setActiveView(option.view ?? 'dashboard')
                              setOpenMenu(null)
                            }}
                          >
                            <span>{option.label}</span>
                            {option.shortcut ? (
                              <span className="master-shortcut">{option.shortcut}</span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : module === 'Daily Entry' ? (
                    <div
                      className={`module-dropdown ${openMenu === 'daily' ? 'is-open' : ''}`}
                      key={module}
                      onMouseEnter={() => setOpenMenu('daily')}
                      onMouseLeave={() => {
                        setOpenMenu(null)
                        setOpenSubmenu(null)
                      }}
                    >
                      <a href="#" className="module-link">
                        {module}
                        <span className="module-caret" aria-hidden="true">
                          <ChevronDown size={14} strokeWidth={2.4} />
                        </span>
                      </a>

                      <div className="module-dropdown-menu">
                        <div className="module-dropdown-title">Daily Entry</div>
                        <div className="module-dropdown-scroll-area">
                          <DropdownList
                            items={dailyEntryOptions}
                            menuKey="daily"
                            openSubmenu={openSubmenu}
                            setOpenSubmenu={setOpenSubmenu}
                          />
                        </div>
                      </div>
                      {openSubmenu?.key?.startsWith('daily-') ? (
                        <div
                          className="module-submenu module-floating-submenu"
                          style={{ top: `${openSubmenu.top}px`, left: `${openSubmenu.left}px` }}
                        >
                          {openSubmenu.items.map((child) => (
                            <button type="button" className="module-dropdown-item" key={child.label}>
                              <span>{child.label}</span>
                              {child.shortcut ? (
                                <span className="master-shortcut">{child.shortcut}</span>
                              ) : null}
                            </button>
                          ))}
                          <button type="button" className="module-dropdown-item">
                            <span>CLOSE</span>
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : module === 'Reports' ? (
                    <div
                      className={`module-dropdown ${openMenu === 'reports' ? 'is-open' : ''}`}
                      key={module}
                      onMouseEnter={() => setOpenMenu('reports')}
                      onMouseLeave={() => {
                        setOpenMenu(null)
                        setOpenSubmenu(null)
                      }}
                    >
                      <a href="#" className="module-link">
                        {module}
                        <span className="module-caret" aria-hidden="true">
                          <ChevronDown size={14} strokeWidth={2.4} />
                        </span>
                      </a>

                      <div className="module-dropdown-menu">
                        <div className="module-dropdown-title">Reports</div>
                        <div className="module-dropdown-scroll-area">
                          <DropdownList
                            items={reportOptions}
                            menuKey="reports"
                            openSubmenu={openSubmenu}
                            setOpenSubmenu={setOpenSubmenu}
                          />
                        </div>
                      </div>
                      {openSubmenu?.key?.startsWith('reports-') ? (
                        <div
                          className="module-submenu module-floating-submenu"
                          style={{ top: `${openSubmenu.top}px`, left: `${openSubmenu.left}px` }}
                        >
                          {openSubmenu.items.map((child) => (
                            <button type="button" className="module-dropdown-item" key={child.label}>
                              <span>{child.label}</span>
                              {child.shortcut ? (
                                <span className="master-shortcut">{child.shortcut}</span>
                              ) : null}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <a key={module} href="#" className="module-link">
                      {module}
                    </a>
                  ),
                )}
              </nav>
            </div>

            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 py-2 py-lg-0">
              <div className="search-box">
                <input
                  type="search"
                  className="form-control"
                  placeholder="Search Command..."
                />
                <span className="top-search-icon">
                  <Search size={14} strokeWidth={2.25} />
                </span>
              </div>
              <button type="button" className="btn btn-primary quit-btn">
                Quit
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="container-fluid px-3 px-lg-4">
          {activeView === 'ledger-ac' ? (
            <LedgerACPage />
          ) : activeView === 'purchase-party' ? (
            <PurchasePartyPage />
          ) : activeView === 'sales-party' ? (
            <SalesPartyPage />
          ) : activeView === 'salesman-list' ? (
            <SalesManListPage />
          ) : activeView === 'schemes' ? (
            <SchemesPage />
          ) : activeView === 'members' ? (
            <MembersPage />
          ) : activeView === 'product-groups' ? (
            <ProductGroupsPage />
          ) : activeView === 'item-creation' ? (
            <ItemCreationPage />
          ) : activeView === 'cheque-book-creation' ? (
            <ChequeBookCreationPage />
          ) : activeView === 'narrations' ? (
            <NarrationsPage />
          ) : (
            <>
              <div className="toolbar">
                <div className="toolbar-chip">
                  <CalendarClock size={14} strokeWidth={2.2} />
                  <span>Today: Oct 24, 2023</span>
                </div>
                <button type="button" className="toolbar-btn">
                  <FileSpreadsheet size={14} strokeWidth={2.2} />
                  <span>Export PDF</span>
                </button>
              </div>

              <div className="row dashboard-grid row-cols-1 row-cols-md-2 row-cols-xl-5">
                {cards.map((card) => (
                  <div className="col" key={card.title}>
                    <DashboardCard {...card} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
