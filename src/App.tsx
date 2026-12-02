import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

type IconName =
  | "grid"
  | "shop"
  | "pill"
  | "clock"
  | "file"
  | "snow"
  | "return"
  | "receipt"
  | "wallet"
  | "wifi"
  | "audit"
  | "chevron"
  | "search"
  | "plus"
  | "bell"
  | "help"
  | "arrow"
  | "download"
  | "close"
  | "box"
  | "warning"
  | "check"
  | "dots"
  | "logout"
  | "filter"
  | "menu"
  | "trend";
function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    shop: (
      <>
        <path d="m3 9 2-6h14l2 6M4 13v8h16v-8M9 21v-7h6v7M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9Z" />
      </>
    ),
    pill: (
      <>
        <path d="m9 15 6-6M4.5 19.5a5 5 0 0 1 0-7L12.5 4.5a5 5 0 0 1 7 7l-8 8a5 5 0 0 1-7 0Z" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H5v18h14V8Zm0 0v5h5M8 12h8M8 16h5" />
      </>
    ),
    snow: (
      <>
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1" />
      </>
    ),
    return: (
      <>
        <path d="M9 5 4 10l5 5M4 10h11a5 5 0 0 1 0 10h-3" />
      </>
    ),
    receipt: (
      <>
        <path d="M5 3v18l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2ZM9 9h6M9 13h6" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 8V5H5a2 2 0 0 1 0-4M4 5v15h17V8H4M21 12h-6v5h6" />
      </>
    ),
    wifi: (
      <>
        <path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 16a5.5 5.5 0 0 1 7 0" />
        <circle cx="12" cy="20" r=".7" />
      </>
    ),
    audit: (
      <>
        <path d="M9 3H5v18h14V3h-4M9 2h6v4H9ZM8 11h8M8 15h5" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    bell: (
      <>
        <path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4ZM10 21h4" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 8.5a2.5 2.5 0 1 1 4 2c-1.5 1-1.5 1-1.5 3M12 17h.01" />
      </>
    ),
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    download: (
      <>
        <path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    box: (
      <>
        <path d="m3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5M12 12v10M7 4.8l10 5.5" />
      </>
    ),
    warning: (
      <>
        <path d="m12 3 10 18H2ZM12 9v5M12 17h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    dots: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    logout: (
      <>
        <path d="M9 3H4v18h5M9 12h12m-4-4 4 4-4 4" />
      </>
    ),
    filter: (
      <>
        <path d="M4 6h16M7 12h10M10 18h4" />
        <circle cx="9" cy="6" r="2" fill="currentColor" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    trend: <path d="m3 17 6-6 4 4 8-10m-6 0h6v6" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

type Drug = {
  id: number;
  brand: string;
  generic: string;
  dose: string;
  barcode: string;
  pack: string;
  unit: string;
  units: number;
  stock: number;
  reorder: number;
  batch: string;
  expiry: string;
  status: "Healthy" | "Near expiry" | "Expiring soon" | "Expired";
  tax: string;
  rx: boolean;
  cold: boolean;
  color: string;
};
const initialDrugs: Drug[] = [
  {
    id: 1,
    brand: "Panadol Extra",
    generic: "Paracetamol + Caffeine",
    dose: "500mg / 65mg",
    barcode: "6161102750012",
    pack: "Box",
    unit: "Tablets",
    units: 100,
    stock: 2450,
    reorder: 200,
    batch: "PNE-24081",
    expiry: "31 Aug 2027",
    status: "Healthy",
    tax: "B",
    rx: false,
    cold: false,
    color: "mint",
  },
  {
    id: 2,
    brand: "Augmentin",
    generic: "Amoxicillin + Clavulanic Acid",
    dose: "625mg",
    barcode: "5017007014823",
    pack: "Box",
    unit: "Tablets",
    units: 14,
    stock: 84,
    reorder: 100,
    batch: "AUG-25019",
    expiry: "30 Jun 2026",
    status: "Near expiry",
    tax: "B",
    rx: true,
    cold: false,
    color: "purple",
  },
  {
    id: 3,
    brand: "Lantus SoloStar",
    generic: "Insulin Glargine",
    dose: "100 IU/ml",
    barcode: "4030685050681",
    pack: "Box",
    unit: "Pens",
    units: 5,
    stock: 125,
    reorder: 20,
    batch: "LNT-24062",
    expiry: "31 Dec 2026",
    status: "Healthy",
    tax: "B",
    rx: true,
    cold: true,
    color: "blue",
  },
  {
    id: 4,
    brand: "Coartem",
    generic: "Artemether + Lumefantrine",
    dose: "20mg / 120mg",
    barcode: "7612797367429",
    pack: "Box",
    unit: "Tablets",
    units: 24,
    stock: 480,
    reorder: 100,
    batch: "CRT-24037",
    expiry: "30 Apr 2026",
    status: "Expiring soon",
    tax: "B",
    rx: true,
    cold: false,
    color: "orange",
  },
  {
    id: 5,
    brand: "Brufen",
    generic: "Ibuprofen",
    dose: "400mg",
    barcode: "5014563019506",
    pack: "Box",
    unit: "Tablets",
    units: 100,
    stock: 38,
    reorder: 100,
    batch: "BRF-25011",
    expiry: "31 Mar 2028",
    status: "Healthy",
    tax: "B",
    rx: false,
    cold: false,
    color: "purple",
  },
  {
    id: 6,
    brand: "Zyrtec",
    generic: "Cetirizine Hydrochloride",
    dose: "10mg",
    barcode: "5413869054038",
    pack: "Box",
    unit: "Tablets",
    units: 30,
    stock: 360,
    reorder: 60,
    batch: "ZYR-23094",
    expiry: "31 Mar 2026",
    status: "Expired",
    tax: "B",
    rx: false,
    cold: false,
    color: "mint",
  },
  {
    id: 7,
    brand: "Betadine",
    generic: "Povidone-Iodine",
    dose: "10% · 125ml",
    barcode: "6001234567891",
    pack: "Carton",
    unit: "Bottles",
    units: 12,
    stock: 156,
    reorder: 24,
    batch: "BTD-25028",
    expiry: "30 Sep 2027",
    status: "Healthy",
    tax: "A",
    rx: false,
    cold: false,
    color: "orange",
  },
];
const navItems: { label: string; icon: IconName; count?: string }[] = [
  { label: "Drugs & Batches", icon: "pill" },
  { label: "Expiry Watchlist", icon: "clock", count: "12" },
  { label: "Prescriptions & Controlled Drugs", icon: "file" },
  { label: "Cold-Chain Logs", icon: "snow" },
  { label: "Supplier Returns & Recalls", icon: "return" },
  { label: "KRA eTIMS & Claims", icon: "receipt" },
];
const workspacePages = [
  "Overview",
  "Retail POS",
  ...navItems.map((item) => item.label),
  "M-Pesa & Shifts",
  "Offline Terminals",
  "Audit Logs",
  "Sales Reports",
  "Help Center",
  "My Profile",
];
function pageFromUrl() {
  const requested = new URLSearchParams(window.location.search).get("view");
  const aliases: Record<string, string> = {
    "Prescriptions & Rx": "Prescriptions & Controlled Drugs",
    "Supplier Returns": "Supplier Returns & Recalls",
  };
  const page = requested ? aliases[requested] || requested : "";
  return workspacePages.includes(page) ? page : "Drugs & Batches";
}
function Badge({ children, tone = "green" }: { children: ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
function StatCard({
  label,
  value,
  icon,
  tone,
  children,
  onClick,
}: {
  label: string;
  value: string;
  icon: IconName;
  tone: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <div className={`stat-card ${onClick ? "stat-card-action" : ""}`}>
      {onClick && (
        <button
          className="stat-card-link"
          aria-label={`View ${label.toLowerCase()}`}
          onClick={onClick}
        />
      )}
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>
          <Icon name={icon} size={19} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">{children}</div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(pageFromUrl);
  const [branch, setBranch] = useState("Nairobi CBD Chemist");
  const [role, setRole] = useState("Super Admin");
  const [drugs, setDrugs] = useState(initialDrugs);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All stock");
  const [tab, setTab] = useState("All drugs");
  const [modal, setModal] = useState(false);
  const [detail, setDetail] = useState<Drug | null>(null);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [period, setPeriod] = useState("This month");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const overview = page === "Overview";
  const inventory = ["Drugs & Batches", "Expiry Watchlist", "Cold-Chain Logs"].includes(page);
  useEffect(() => {
    function restoreView() {
      setPage(pageFromUrl());
      setMobileNav(false);
      setNoticeOpen(false);
      setModal(false);
      setDetail(null);
      setFilter("All stock");
      setQuery("");
      setTab("All drugs");
    }
    window.addEventListener("popstate", restoreView);
    return () => window.removeEventListener("popstate", restoreView);
  }, []);
  useEffect(() => {
    if (modal) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [modal]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    function handleShortcut(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileNav(false);
        setNoticeOpen(false);
      }
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        searchRef.current &&
        !modal &&
        !detail
      ) {
        e.preventDefault();
        searchRef.current.focus();
      }
      if (detail && e.key === "Escape") setDetail(null);
      if (detail && e.key === "Tab") {
        const buttons = document.querySelectorAll<HTMLButtonElement>(".detail-card button");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [modal, detail]);
  function navigate(label: string) {
    if (!workspacePages.includes(label)) return;
    const url = new URL(window.location.href);
    if (url.searchParams.get("view") !== label) {
      url.searchParams.set("view", label);
      window.history.pushState(null, "", url);
    }
    setPage(label);
    setMobileNav(false);
    setNoticeOpen(false);
    setModal(false);
    setDetail(null);
    setFilter("All stock");
    setQuery("");
    setTab("All drugs");
  }
  const visible = drugs.filter((d) => {
    const search = `${d.brand} ${d.generic} ${d.barcode} ${d.batch}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return (
      search &&
      (filter !== "Low stock" || d.stock < d.reorder) &&
      (filter !== "Expiring / expired batches" || d.status !== "Healthy") &&
      (tab !== "Prescription only" || d.rx) &&
      (tab !== "Cold-chain" || d.cold) &&
      (page !== "Expiry Watchlist" || d.status !== "Healthy") &&
      (page !== "Cold-Chain Logs" || d.cold)
    );
  });
  function addDrug(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) || "");
    const expiry = new Date(`${text("expiry")}T12:00:00`);
    const days = (expiry.getTime() - new Date("2026-04-15").getTime()) / 86400000;
    const drug: Drug = {
      id: Date.now(),
      brand: text("brand"),
      generic: text("generic"),
      dose: "Newly added",
      barcode: text("barcode"),
      pack: text("pack"),
      unit: text("unit"),
      units: Number(text("units")),
      stock: Number(text("units")) * Number(text("packs")),
      reorder: Number(text("reorder")),
      batch: text("batch"),
      expiry: expiry.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status:
        days < 0
          ? "Expired"
          : days <= 30
            ? "Expiring soon"
            : days <= 90
              ? "Near expiry"
              : "Healthy",
      tax: text("tax"),
      rx: data.has("rx"),
      cold: data.has("cold"),
      color: "mint",
    };
    setDrugs((prev) => [drug, ...prev]);
    setModal(false);
    setToast(`${drug.brand} and initial batch added to this session.`);
    e.currentTarget.reset();
  }
  function exportInventory() {
    const rows = [
      ["Brand", "Generic", "Barcode", "Stock", "Batch", "Expiry", "Tax"],
      ...visible.map((d) => [d.brand, d.generic, d.barcode, d.stock, d.batch, d.expiry, d.tax]),
    ];
    const url = URL.createObjectURL(
      new Blob(
        [rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n")],
        { type: "text/csv" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "duka-pharmacy-inventory.csv";
    a.click();
    URL.revokeObjectURL(url);
    setToast("Inventory exported as CSV.");
  }
  return (
    <div className="app-shell">
      {mobileNav && <div className="sidebar-scrim" onClick={() => setMobileNav(false)} />}
      <aside className={`sidebar ${mobileNav ? "is-open" : ""}`}>
        <a
          className="brand"
          href="?view=Overview"
          onClick={(e) => {
            e.preventDefault();
            navigate("Overview");
          }}
        >
          <span className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>
            duka<span className="brand-dot">.</span>
            <small>RETAIL & PHARMACY OS</small>
          </span>
        </a>
        <div className="workspace-label">
          WORKSPACE <span>PRO</span>
        </div>
        <nav id="sidebar-navigation" aria-label="Main navigation">
          <button
            className={`nav-item ${overview ? "active" : ""}`}
            aria-current={overview ? "page" : undefined}
            onClick={() => navigate("Overview")}
          >
            <Icon name="grid" />
            Overview
          </button>
          <button
            className={`nav-item ${page === "Retail POS" ? "active" : ""}`}
            aria-current={page === "Retail POS" ? "page" : undefined}
            onClick={() => navigate("Retail POS")}
          >
            <Icon name="shop" />
            Retail POS
            <Icon name="arrow" size={15} className="nav-end" />
          </button>
          <div className="nav-group-label">
            PHARMACY <span className="small-dot" />
          </div>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${page === item.label ? "active" : ""}`}
              aria-current={page === item.label ? "page" : undefined}
              onClick={() => navigate(item.label)}
            >
              <Icon name={item.icon} />
              {item.label}
              {item.count && <span className="nav-count">{item.count}</span>}
            </button>
          ))}
          <div className="nav-divider" />
          {(
            [
              { label: "M-Pesa & Shifts", icon: "wallet" },
              { label: "Offline Terminals", icon: "wifi" },
              { label: "Audit Logs", icon: "audit" },
            ] as const
          ).map((item) => (
            <button
              key={item.label}
              className={`nav-item ${page === item.label ? "active" : ""}`}
              aria-current={page === item.label ? "page" : undefined}
              onClick={() => navigate(item.label)}
            >
              <Icon name={item.icon} />
              {item.label}
              {item.label === "Offline Terminals" && <span className="terminal-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <span className="support-icon">
              <Icon name="help" size={20} />
            </span>
            <strong>A little help goes a long way.</strong>
            <p>Your team, our support.</p>
            <button
              aria-current={page === "Help Center" ? "page" : undefined}
              onClick={() => navigate("Help Center")}
            >
              Visit help center <Icon name="arrow" size={15} />
            </button>
          </div>
          <button
            className="profile"
            aria-current={page === "My Profile" ? "page" : undefined}
            onClick={() => navigate("My Profile")}
          >
            <span className="avatar">AK</span>
            <span>
              <strong>Alex Kamau</strong>
              <small>alex@duka.co.ke</small>
            </span>
            <Icon name="chevron" size={16} />
          </button>
          <div className="sidebar-version">
            <span className="small-dot" /> All systems operational <span>v2.4.0</span>
          </div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Open navigation"
            aria-expanded={mobileNav}
            aria-controls="sidebar-navigation"
            onClick={() => setMobileNav(true)}
          >
            <Icon name="menu" />
          </button>
          <div className="branch-control">
            <span className="branch-icon">
              <Icon name="shop" size={19} />
            </span>
            <div>
              <small>CURRENT BRANCH</small>
              <select
                aria-label="Current branch"
                value={branch}
                onChange={(e) => {
                  setBranch(e.target.value);
                  setToast(`Switched to ${e.target.value}. Showing illustrative demo data.`);
                }}
              >
                <option>Nairobi CBD Chemist</option>
                <option>Westlands Pharmacy</option>
                <option>Karen Retail & Pharmacy</option>
              </select>
            </div>
          </div>
          <div className="header-right">
            <button
              className="sync-status"
              onClick={() => navigate("Offline Terminals")}
              aria-label="View terminal sync status"
            >
              <span className="small-dot" />
              Online <span className="sync-dash">—</span> <span>0 Queued</span>
            </button>
            <span className="header-divider" />
            <div className="role-select">
              <span className="role-dot" />
              <select
                aria-label="Switch role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Super Admin</option>
                <option>Branch Manager</option>
              </select>
            </div>
            <div className="notifications-wrap">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                aria-expanded={noticeOpen}
                onClick={() => setNoticeOpen(!noticeOpen)}
              >
                <Icon name="bell" />
                <i />
              </button>
              {noticeOpen && (
                <div className="notification-popover">
                  <strong>Workspace notifications</strong>
                  <p>
                    <span className="small-dot" />
                    12 batches need an expiry review.
                  </p>
                  <p>
                    <span className="small-dot" />
                    All terminals are synced.
                  </p>
                  <button
                    className="text-button"
                    onClick={() => {
                      navigate("Expiry Watchlist");
                      setNoticeOpen(false);
                    }}
                  >
                    Review expiry watchlist <Icon name="arrow" size={14} />
                  </button>
                </div>
              )}
            </div>
            <button
              className="header-avatar"
              aria-label="Open my profile"
              onClick={() => navigate("My Profile")}
            >
              AK
            </button>
          </div>
        </header>
        <main>
          <div className="breadcrumb">
            <span>{overview ? "Workspace" : inventory ? "Pharmacy" : "Workspace"}</span>
            <span>/</span>
            <strong>{page}</strong>
          </div>
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                {overview
                  ? "THE BIG PICTURE"
                  : inventory
                    ? "PHARMACY MANAGEMENT"
                    : "WORKSPACE OPERATIONS"}
              </div>
              <h1>{overview ? "Business overview" : page}</h1>
              <p>
                {overview
                  ? "A clear view of your business. Every branch, every shilling."
                  : inventory
                    ? "Your inventory, in good health. Track drugs, batches, and every unit in between."
                    : `Monitor and manage ${page.toLowerCase()} across your workspace.`}
              </p>
            </div>
            <div className="heading-actions">
              {overview ? (
                <label className="period-control">
                  <Icon name="clock" size={16} />
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    aria-label="Reporting period"
                  >
                    <option>This month</option>
                    <option>This week</option>
                  </select>
                </label>
              ) : inventory ? (
                <button className="button button-white" onClick={exportInventory}>
                  <Icon name="download" size={16} />
                  Export
                </button>
              ) : (
                <button className="button button-white" onClick={() => navigate("Help Center")}>
                  <Icon name="help" size={16} />
                  Help center
                </button>
              )}
              <button
                className="button button-primary"
                onClick={() => (inventory ? setModal(true) : navigate("Drugs & Batches"))}
              >
                <Icon name={inventory ? "plus" : "pill"} size={18} />
                {inventory ? "Add Drug & Batch" : "Manage inventory"}
              </button>
            </div>
          </div>
          {overview ? (
            <Overview period={period} role={role} onNavigate={navigate} />
          ) : inventory ? (
            <>
              <section className="stats-grid" aria-label="Inventory statistics">
                <StatCard
                  label="Total drugs"
                  value={String(1248 + drugs.length - 7).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                  icon="pill"
                  tone="mint"
                  onClick={() => navigate("Drugs & Batches")}
                >
                  <span className="positive">
                    <Icon name="trend" size={13} /> 24 added
                  </span>
                  <span>this month</span>
                </StatCard>
                <StatCard
                  label="Low stock alerts"
                  value="18"
                  icon="box"
                  tone="amber"
                  onClick={() => {
                    navigate("Drugs & Batches");
                    setFilter("Low stock");
                  }}
                >
                  <span className="amber-text">Below reorder level</span>
                  <Icon name="arrow" size={15} />
                </StatCard>
                <StatCard
                  label="Expiring / expired batches"
                  value="12"
                  icon="clock"
                  tone="rose"
                  onClick={() => navigate("Expiry Watchlist")}
                >
                  <span className="rose-text">8 expiring ≤ 30d</span>
                  <span className="separator-dot">·</span>
                  <span>4 expired</span>
                </StatCard>
                <StatCard
                  label="Cold-chain items"
                  value={String(36 + drugs.filter((d) => d.cold).length - 1)}
                  icon="snow"
                  tone="blue"
                  onClick={() => navigate("Cold-Chain Logs")}
                >
                  <span className="sky-text">2–8°C storage</span>
                  <span className="mini-dot" />
                  <span>All in range</span>
                </StatCard>
              </section>
              <div className="expiry-banner">
                <span className="banner-icon">
                  <Icon name="warning" size={19} />
                </span>
                <div>
                  <strong>A little attention today. Safer dispensing tomorrow.</strong>
                  <p>
                    12 batches are expired or approaching expiry. Review them before your next sale.
                  </p>
                </div>
                <button onClick={() => navigate("Expiry Watchlist")}>
                  Review watchlist <Icon name="arrow" size={16} />
                </button>
              </div>
              <section className="inventory-panel">
                <div className="inventory-title">
                  <div>
                    <h2>
                      {page === "Drugs & Batches"
                        ? "Drug inventory"
                        : page === "Expiry Watchlist"
                          ? "Batch expiry watchlist"
                          : "Cold-chain inventory"}{" "}
                      <span className="count-badge">
                        {page === "Drugs & Batches" ? "1,248" : visible.length}
                      </span>
                    </h2>
                    <p>A single source of truth for every drug on your shelves.</p>
                  </div>
                  <span className="updated">
                    <span className="small-dot" />
                    Updated just now
                  </span>
                </div>
                <div className="inventory-tabs">
                  {["All drugs", "Prescription only", "Cold-chain"].map((t) => (
                    <button
                      className={tab === t ? "selected" : ""}
                      key={t}
                      onClick={() => setTab(t)}
                    >
                      {t === "Cold-chain" && <Icon name="snow" size={14} />} {t}
                      {t === "All drugs" && (
                        <span>{drugs.length === 7 ? "1,248" : 1248 + drugs.length - 7}</span>
                      )}
                    </button>
                  ))}
                </div>
                <div className="table-toolbar">
                  <div className="search-input">
                    <Icon name="search" size={18} />
                    <input
                      ref={searchRef}
                      aria-label="Search drug inventory"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search brand, generic name, barcode, or batch number…"
                    />
                    {query && (
                      <button aria-label="Clear search" onClick={() => setQuery("")}>
                        <Icon name="close" size={15} />
                      </button>
                    )}
                    <kbd>⌘ K</kbd>
                  </div>
                  <label className="filter-select">
                    <Icon name="filter" size={17} />
                    <select
                      aria-label="Filter inventory"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      <option>All stock</option>
                      <option>Expiring / expired batches</option>
                      <option>Low stock</option>
                    </select>
                  </label>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th className="check-cell">
                          <input
                            type="checkbox"
                            aria-label="Select all displayed drugs"
                            onChange={(e) => {
                              const checked = e.target.checked;
                              document
                                .querySelectorAll<HTMLInputElement>(".row-check")
                                .forEach((c) => {
                                  c.checked = checked;
                                });
                            }}
                          />
                        </th>
                        <th>
                          Drug details <span className="sort-mark">↓</span>
                        </th>
                        <th>Pack / base unit</th>
                        <th>Total stock</th>
                        <th>Batch & expiry</th>
                        <th>Tax & tags</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {visible.map((d) => (
                        <tr key={d.id}>
                          <td className="check-cell">
                            <input
                              className="row-check"
                              type="checkbox"
                              aria-label={`Select ${d.brand}`}
                            />
                          </td>
                          <td>
                            <div className="drug-details">
                              <span className={`drug-icon ${d.color}`}>
                                <Icon
                                  name={d.cold ? "snow" : d.unit === "Bottles" ? "box" : "pill"}
                                  size={20}
                                />
                              </span>
                              <div>
                                <button className="drug-name" onClick={() => setDetail(d)}>
                                  {d.brand}
                                  <span>{d.dose}</span>
                                </button>
                                <div className="generic-name">{d.generic}</div>
                                <div className="barcode">{d.barcode}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="pack-label">
                              1 {d.pack} <span>=</span> {d.units} {d.unit}
                            </span>
                            <small className="cell-sub">
                              Dispensed per {d.unit.toLowerCase().replace(/s$/, "")}
                            </small>
                          </td>
                          <td>
                            <strong
                              className={`stock-number ${d.stock < d.reorder ? "amber-text" : ""}`}
                            >
                              {d.stock.toLocaleString()}
                              <span>{d.unit.toLowerCase()}</span>
                            </strong>
                            {d.stock < d.reorder ? (
                              <span className="stock-status amber-text">
                                <span className="small-dot" />
                                Low stock
                              </span>
                            ) : (
                              <span className="stock-status">
                                <span className="small-dot" />
                                In stock
                              </span>
                            )}
                          </td>
                          <td>
                            <div className="batch-line">
                              <span className="batch-code">{d.batch}</span>
                              <span className="batch-count">+{d.id === 1 ? 2 : 1}</span>
                            </div>
                            <div className="expiry-line">
                              <span>{d.expiry}</span>
                              <Badge
                                tone={
                                  d.status === "Healthy"
                                    ? "green"
                                    : d.status === "Near expiry"
                                      ? "amber"
                                      : "rose"
                                }
                              >
                                {d.status}
                              </Badge>
                            </div>
                          </td>
                          <td>
                            <div className="tag-stack">
                              <span className="tax-tag">Tax {d.tax}</span>
                              {d.rx && <span className="rx-tag">Rx</span>}
                              {d.cold && (
                                <Badge tone="sky">
                                  <Icon name="snow" size={11} />
                                  Cold-chain
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td>
                            <button
                              className="icon-button row-more"
                              aria-label={`View ${d.brand} details`}
                              onClick={() => setDetail(d)}
                            >
                              <Icon name="dots" size={19} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {visible.length === 0 && (
                    <div className="empty-state">
                      <Icon name="search" size={28} />
                      <strong>No matching drugs</strong>
                      <p>Try a different search or stock filter.</p>
                      <button
                        className="text-button"
                        onClick={() => {
                          setQuery("");
                          setFilter("All stock");
                          setTab("All drugs");
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>
                <div className="table-footer">
                  <span>
                    Showing{" "}
                    <strong>
                      {visible.length ? "1" : "0"}–{visible.length}
                    </strong>{" "}
                    of <strong>{visible.length}</strong> demo drugs{" "}
                    <span className="footer-divider">|</span> 1,248 in full inventory
                  </span>
                  <div className="pagination">
                    <button disabled aria-label="Previous page">
                      <Icon name="chevron" className="rotate-right" size={16} />
                    </button>
                    <button className="current" aria-current="page">
                      1
                    </button>
                    <button disabled aria-label="Next page">
                      <Icon name="chevron" className="rotate-left" size={16} />
                    </button>
                  </div>
                </div>
              </section>
              <div className="inventory-note">
                <Icon name="help" size={15} />
                <span>
                  Stock is tracked in base units. Batches are dispensed using <strong>FEFO</strong>{" "}
                  — first expiry, first out.
                </span>
                <span className="note-right">
                  <span className="small-dot" /> eTIMS ready
                </span>
              </div>
            </>
          ) : (
            <Operations key={page} page={page} branch={branch} role={role} onNavigate={navigate} />
          )}
          <footer className="page-footer">
            <span>Built for the way Kenya does business.</span>
            <span>
              <span className="kenya-mark" />
              All amounts in KES <span>·</span> Africa/Nairobi (EAT)
            </span>
          </footer>
        </main>
      </div>
      <dialog
        ref={dialogRef}
        className="drug-dialog"
        aria-label="Add drug and initial batch"
        onCancel={() => setModal(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(false);
        }}
      >
        <form onSubmit={addDrug}>
          <div className="modal-header">
            <span className="modal-icon mint">
              <Icon name="pill" size={23} />
            </span>
            <div>
              <span className="eyebrow">GROW YOUR INVENTORY</span>
              <h2>Add drug & initial batch</h2>
              <p>One drug, every detail. Ready for your next sale.</p>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Close modal"
              onClick={() => setModal(false)}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="modal-body">
            <div className="form-section-label">
              <span>01</span> Drug information
            </div>
            <div className="form-grid">
              <Field label="Brand name" name="brand" placeholder="e.g. Panadol Extra" />
              <Field label="Generic name" name="generic" placeholder="e.g. Paracetamol" />
              <Field label="Barcode" name="barcode" placeholder="Scan or enter barcode" />
              <label className="field">
                Category
                <select name="category" required>
                  <option value="">Select category</option>
                  <option>Analgesics</option>
                  <option>Antibiotics</option>
                  <option>Antidiabetics</option>
                  <option>Antimalarials</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <div className="form-section-label">
              <span>02</span> Units & stock levels
            </div>
            <div className="form-grid four-cols">
              <label className="field">
                Pack unit
                <select name="pack">
                  <option>Box</option>
                  <option>Carton</option>
                  <option>Pack</option>
                </select>
              </label>
              <label className="field">
                Base unit
                <select name="unit">
                  <option>Tablets</option>
                  <option>Capsules</option>
                  <option>Bottles</option>
                  <option>Pens</option>
                  <option>Vials</option>
                </select>
              </label>
              <Field label="Units per pack" name="units" type="number" placeholder="100" min="1" />
              <Field label="Reorder level" name="reorder" type="number" placeholder="20" min="0" />
            </div>
            <div className="form-section-label">
              <span>03</span> Initial batch & pricing
            </div>
            <div className="form-grid">
              <Field label="Batch number" name="batch" placeholder="e.g. PNE-26001" />
              <Field label="Expiry date" name="expiry" type="date" />
              <Field label="Packs received" name="packs" type="number" placeholder="10" min="1" />
              <Field
                label="Buying price / pack (KES)"
                name="buying"
                type="number"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
              <Field
                label="Selling price / base unit (KES)"
                name="selling"
                type="number"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
              <label className="field">
                eTIMS tax code
                <select name="tax">
                  <option value="B">B — Zero rated (0%)</option>
                  <option value="A">A — Standard VAT (16%)</option>
                  <option value="D">D — Exempt</option>
                </select>
              </label>
            </div>
            <div className="checkbox-options">
              <label>
                <input name="rx" type="checkbox" />
                <span>
                  <strong>Requires prescription</strong>
                  <small>Valid Rx needed to dispense</small>
                </span>
              </label>
              <label>
                <input name="cold" type="checkbox" />
                <span>
                  <strong>Cold-chain storage</strong>
                  <small>Store between 2–8°C</small>
                </span>
                <Icon name="snow" size={18} />
              </label>
            </div>
            <p className="session-note">
              Demo workspace: additions are available for this session only.
            </p>
          </div>
          <div className="modal-footer">
            <span>
              <Icon name="check" size={14} /> eTIMS-compliant inventory
            </span>
            <button type="button" className="button button-white" onClick={() => setModal(false)}>
              Cancel
            </button>
            <button className="button button-primary" type="submit">
              <Icon name="plus" size={17} />
              Add Drug & Batch
            </button>
          </div>
        </form>
      </dialog>
      {detail && (
        <div className="detail-backdrop" onClick={() => setDetail(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`${detail.brand} details`}
            className="detail-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="detail-header">
              <span className={`drug-icon ${detail.color}`}>
                <Icon name="pill" size={24} />
              </span>
              <button
                className="icon-button"
                aria-label="Close drug details"
                autoFocus
                onClick={() => setDetail(null)}
              >
                <Icon name="close" />
              </button>
            </div>
            <span className="eyebrow">DRUG & BATCH DETAILS</span>
            <h2>{detail.brand}</h2>
            <p>
              {detail.generic} · {detail.dose}
            </p>
            <dl>
              {[
                ["Barcode", detail.barcode],
                ["Pack conversion", `1 ${detail.pack} = ${detail.units} ${detail.unit}`],
                ["Available stock", `${detail.stock.toLocaleString()} ${detail.unit}`],
                ["Batch number", detail.batch],
                ["Expiry date", detail.expiry],
                ["Status", detail.status],
                ["eTIMS tax code", detail.tax],
                ["Prescription", detail.rx ? "Required" : "Not required"],
                ["Storage", detail.cold ? "Cold-chain · 2–8°C" : "Room temperature"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <button className="button button-primary" onClick={() => setDetail(null)}>
              Done
            </button>
          </section>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          <span className="toast-check">
            <Icon name="check" size={17} />
          </span>
          {toast}
          <button
            className="icon-button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  min,
  step,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  min?: string;
  step?: string;
}) {
  return (
    <label className="field">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        min={min}
        step={step}
        required
        autoComplete="off"
      />
    </label>
  );
}
function Overview({
  period,
  role,
  onNavigate,
}: {
  period: string;
  role: string;
  onNavigate: (page: string) => void;
}) {
  const weekly = period === "This week";
  const amounts = weekly
    ? ["KES 684,250", "KES 192,840", "68.4%", "6"]
    : ["KES 2,845,600", "KES 784,250", "68.4%", "6"];
  return (
    <>
      <div className="overview-context">
        <span className="small-dot" />
        {role === "Super Admin" ? "Across all 4 branches" : "Your selected branch"}
        <span>1–{weekly ? "7" : "30"} April 2026</span>
        <Badge tone="slate">Illustrative demo data</Badge>
      </div>
      <section className="stats-grid overview-stats">
        {[
          {
            label: "Total revenue",
            icon: "wallet",
            tone: "mint",
            foot: "vs. previous period",
            growth: "+12.8%",
          },
          {
            label: "Gross profit",
            icon: "trend",
            tone: "purple",
            foot: "27.6% profit margin",
            growth: "+8.2%",
          },
          {
            label: "M-Pesa share",
            icon: "receipt",
            tone: "mint",
            foot: "of all payments",
            growth: "+4.1%",
          },
          {
            label: "KRA eTIMS queue",
            icon: "file",
            tone: "amber",
            foot: "Awaiting KRA submission",
            growth: "6 invoices",
          },
        ].map((s, i) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={amounts[i]}
            icon={s.icon as IconName}
            tone={s.tone}
            onClick={() =>
              onNavigate(
                i === 3 ? "KRA eTIMS & Claims" : i === 2 ? "M-Pesa & Shifts" : "Sales Reports",
              )
            }
          >
            <span className={i === 3 ? "amber-text" : "positive"}>{s.growth}</span>
            <span>{s.foot}</span>
          </StatCard>
        ))}
      </section>
      <div className="charts-grid">
        <section className="panel sales-panel">
          <div className="panel-heading">
            <div>
              <h2>{role === "Super Admin" ? "Sales across your branches" : "Your branch sales"}</h2>
              <p>A healthy perspective on performance.</p>
            </div>
            <span className="chart-legend">
              <span className="small-dot" />
              Revenue
            </span>
          </div>
          <div className="sales-chart">
            <div className="chart-y">
              <span>{weekly ? "300k" : "1.2m"}</span>
              <span>{weekly ? "225k" : "900k"}</span>
              <span>{weekly ? "150k" : "600k"}</span>
              <span>{weekly ? "75k" : "300k"}</span>
              <span>0</span>
            </div>
            <div className="chart-bars">
              {[80, 63, 48, 35].slice(0, role === "Super Admin" ? 4 : 1).map((v, i) => (
                <div className="bar-column" key={i}>
                  <span className="bar-amount">
                    {weekly
                      ? ["274,250", "185,000", "136,000", "89,000"][i]
                      : ["1,042,400", "814,200", "596,000", "393,000"][i]}
                  </span>
                  <div className={`chart-bar bar-height-${v}`}>
                    <span />
                  </div>
                  <span className="bar-label">
                    {["Nairobi CBD", "Westlands", "Karen", "Kilimani"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-foot">
            <span>
              <Icon name="trend" size={15} />
              Nairobi CBD leads with 36.6% of total sales
            </span>
            <span>KES</span>
          </div>
        </section>
        <section className="panel payment-panel">
          <div className="panel-heading">
            <div>
              <h2>Every payment, accounted for.</h2>
              <p>Payment channel split</p>
            </div>
            <Icon name="wallet" size={19} />
          </div>
          <div className="donut">
            <div>
              <span>Total collected</span>
              <strong>{weekly ? "684.2K" : "2.84M"}</strong>
              <small>KES</small>
            </div>
          </div>
          <div className="payment-legend">
            {[
              ["M-Pesa Till", "46.2%", "green"],
              ["STK Push", "22.2%", "light-green"],
              ["Cash", "31.6%", "slate"],
            ].map(([l, v, c]) => (
              <div key={l}>
                <span className={`legend-dot ${c}`} />
                <span>{l}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="overview-bottom">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>
                Unmatched M-Pesa transactions <span className="count-badge">3</span>
              </h2>
              <p>A quick reconciliation keeps everything in balance.</p>
            </div>
            <button className="text-button" onClick={() => onNavigate("M-Pesa & Shifts")}>
              View all <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="mini-table">
            <div className="mini-table-head">
              <span>TRANSACTION</span>
              <span>RECEIVED</span>
              <span>AMOUNT</span>
            </div>
            {[
              ["UEF8K2Q9XA", "Today, 10:42 AM", "2,450"],
              ["UEF7H6P3NB", "Today, 09:18 AM", "1,800"],
              ["UED4M8R2KC", "Yesterday, 4:36 PM", "5,200"],
            ].map(([code, time, amount]) => (
              <div key={code}>
                <span>
                  <strong className="mono">{code}</strong>
                  <small>
                    <span className="small-dot" />
                    Awaiting match
                  </small>
                </span>
                <span>{time}</span>
                <strong className="mono">KES {amount}</strong>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Cashier activity</h2>
              <p>The details that protect your bottom line.</p>
            </div>
            <button className="text-button" onClick={() => onNavigate("Audit Logs")}>
              Audit log <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="activity-feed">
            <div>
              <span className="activity-icon rose">
                <Icon name="return" size={17} />
              </span>
              <div>
                <strong>
                  Sale voided <Badge tone="rose">KES 1,250</Badge>
                </strong>
                <p>
                  Mary Wanjiku <span>·</span> Nairobi CBD
                </p>
                <small>Reason: Duplicate transaction</small>
              </div>
              <time>12m ago</time>
            </div>
            <div>
              <span className="activity-icon amber">
                <Icon name="receipt" size={17} />
              </span>
              <div>
                <strong>10% discount applied</strong>
                <p>
                  James Otieno <span>·</span> Westlands
                </p>
                <small>Approved by branch manager</small>
              </div>
              <time>38m ago</time>
            </div>
            <div>
              <span className="activity-icon mint">
                <Icon name="check" size={17} />
              </span>
              <div>
                <strong>Morning shift reconciled</strong>
                <p>
                  Grace Njeri <span>·</span> Karen
                </p>
                <small>No cash variance recorded</small>
              </div>
              <time>1h ago</time>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
function Operations({
  page,
  branch,
  role,
  onNavigate,
}: {
  page: string;
  branch: string;
  role: string;
  onNavigate: (page: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const records: Record<string, string[][]> = {
    "M-Pesa & Shifts": [
      ["UEF8K2Q9XA", "M-Pesa Till · KES 2,450", "Awaiting match"],
      ["UEF7H6P3NB", "STK Push · KES 1,800", "Awaiting match"],
      ["Morning shift", "Grace Njeri · Karen", "Reconciled"],
    ],
    "Audit Logs": [
      ["Sale voided", "Mary Wanjiku · Duplicate transaction · KES 1,250", "12 minutes ago"],
      ["10% discount applied", "James Otieno · Approved by branch manager", "38 minutes ago"],
      ["Morning shift reconciled", "Grace Njeri · No cash variance", "1 hour ago"],
    ],
    "Offline Terminals": [
      ["CBD-TILL-01", "Nairobi CBD Chemist · Last sync just now", "Online"],
      ["CBD-TILL-02", "Nairobi CBD Chemist · Last sync just now", "Online"],
      ["WST-TILL-01", "Westlands Pharmacy · Last sync 1 min ago", "Online"],
    ],
    "Prescriptions & Controlled Drugs": [
      ["RX-2026-0042", "Augmentin 625mg · 14 tablets", "Ready for review"],
      ["RX-2026-0041", "Lantus SoloStar · 5 pens", "Dispensed"],
    ],
    "Supplier Returns & Recalls": [
      ["RET-2026-008", "Zyrtec · Batch ZYR-23094 · Expired", "Awaiting collection"],
      ["RET-2026-007", "Coartem · Batch CRT-24037 · Near expiry", "Draft"],
    ],
    "KRA eTIMS & Claims": [
      ["INV-2026-1842", "KES 4,250 · Standard tax invoice", "Queued"],
      ["INV-2026-1843", "KES 1,800 · Zero-rated invoice", "Queued"],
      ["INV-2026-1841", "KES 2,450 · Zero-rated invoice", "Submitted"],
    ],
    "Retail POS": [
      [
        "Start with your inventory",
        "Browse available drugs, check batches and confirm stock before dispensing.",
        "Inventory ready",
      ],
    ],
    "Sales Reports": [
      ["Total revenue", "This month · All branches · KES 2,845,600", "+12.8%"],
      ["Gross profit", "This month · All branches · KES 784,250 · 27.6% margin", "+8.2%"],
      ["Nairobi CBD", "KES 1,042,400 · 36.6% of total branch sales", "Leading branch"],
      ["Westlands", "KES 814,200 · Monthly sales", "Current month"],
      ["Karen", "KES 596,000 · Monthly sales", "Current month"],
      ["Kilimani", "KES 393,000 · Monthly sales", "Current month"],
    ],
    "Help Center": [
      [
        "Manage drugs & batches",
        "Add a drug and its initial batch from inventory. Stock is tracked in base units.",
        "Inventory guide",
      ],
      [
        "Review expiry alerts",
        "Use the expiry watchlist to inspect expired and near-expiry batches. Dispense using FEFO.",
        "Stock safety",
      ],
      [
        "Reconcile M-Pesa",
        "Compare unmatched payments with your shift records before closing the till.",
        "Payments guide",
      ],
      [
        "Check terminal sync",
        "See terminal connectivity and sync status before continuing offline.",
        "Connectivity",
      ],
    ],
    "My Profile": [
      ["Alex Kamau", "alex@duka.co.ke · Demo workspace user", role],
      ["Current branch", branch, "Selected branch"],
      [
        "Workspace access",
        "Use the role selector in the top bar to preview Super Admin or Branch Manager.",
        "Demo access",
      ],
      ["Regional preferences", "Currency: KES · Timezone: Africa/Nairobi (EAT)", "Kenya"],
    ],
  };
  const filteredRecords = (records[page] || []).filter((record) =>
    record.join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  const helpDestinations: Record<string, string> = {
    "Manage drugs & batches": "Drugs & Batches",
    "Review expiry alerts": "Expiry Watchlist",
    "Reconcile M-Pesa": "M-Pesa & Shifts",
    "Check terminal sync": "Offline Terminals",
  };
  const canReview = !["Help Center", "My Profile", "Retail POS", "Sales Reports"].includes(page);
  return (
    <section className="panel operations-panel">
      <div className="panel-heading">
        <div>
          <h2>
            {page === "Retail POS"
              ? "Your next sale starts here."
              : page === "Help Center"
                ? "How can we help?"
                : page === "My Profile"
                  ? "Your workspace profile"
                  : page === "Sales Reports"
                    ? "Sales & profitability"
                    : `Recent ${page.toLowerCase()}`}
          </h2>
          <p>
            {page === "Help Center"
              ? "Practical guides and shortcuts for your daily workflow."
              : `Illustrative workspace records · ${branch}`}
          </p>
        </div>
        <Badge tone="slate">Demo workspace</Badge>
      </div>
      <div className="operations-toolbar">
        <label className="search-input">
          <Icon name="search" size={17} />
          <input
            aria-label={`Search ${page.toLowerCase()}`}
            placeholder="Search records or guides…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button aria-label="Clear record search" onClick={() => setSearch("")}>
              <Icon name="close" size={15} />
            </button>
          )}
        </label>
        <span>
          {filteredRecords.length} {page === "Help Center" ? "guides" : "records"}
        </span>
      </div>
      {filteredRecords.map(([title, description, status], index) => (
        <div className="operation-entry" key={title}>
          <div className="operation-record">
            <span className="operation-icon mint">
              <Icon name={page === "Offline Terminals" ? "wifi" : "receipt"} />
            </span>
            <div>
              <button
                className="record-title"
                aria-expanded={expanded === title}
                aria-controls={`record-detail-${index}`}
                onClick={() => setExpanded(expanded === title ? null : title)}
              >
                {title}
                <Icon name="chevron" size={14} />
              </button>
              <p>{description}</p>
            </div>
            <Badge
              tone={
                reviewed.includes(title)
                  ? "sky"
                  : ["Queued", "Awaiting match", "Draft"].includes(status)
                    ? "amber"
                    : "green"
              }
            >
              {reviewed.includes(title) ? "Reviewed (demo)" : status}
            </Badge>
          </div>
          {expanded === title && (
            <div className="record-details" id={`record-detail-${index}`}>
              <h3>{title}</h3>
              <p>{description}</p>
              <p>
                {page === "Help Center"
                  ? "Open the related workspace below to explore this workflow."
                  : `Original status: ${status}. This sample record is for demonstration only.`}
              </p>
              <div className="record-actions">
                {canReview && (
                  <button
                    className="button button-primary"
                    onClick={() =>
                      setReviewed((current) =>
                        current.includes(title)
                          ? current.filter((item) => item !== title)
                          : [...current, title],
                      )
                    }
                  >
                    <Icon name="check" size={15} />
                    {reviewed.includes(title) ? "Undo review" : "Mark reviewed (demo)"}
                  </button>
                )}
                <button
                  className="button button-white"
                  onClick={() =>
                    onNavigate(
                      helpDestinations[title] ||
                        (page === "Sales Reports" ? "Overview" : "Drugs & Batches"),
                    )
                  }
                >
                  {page === "Help Center"
                    ? "Open workspace"
                    : page === "Sales Reports"
                      ? "Back to overview"
                      : "View drug inventory"}
                  <Icon name="arrow" size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
      {filteredRecords.length === 0 && (
        <div className="empty-state">
          <Icon name="search" size={25} />
          <strong>No matching records</strong>
          <p>Try another search term.</p>
          <button className="text-button" onClick={() => setSearch("")}>
            Clear search
          </button>
        </div>
      )}
      <div className="operation-footer">
        <button className="button button-white" onClick={() => onNavigate("Drugs & Batches")}>
          View drug inventory
          <Icon name="arrow" size={16} />
        </button>
        <span>This interface uses sample data. No live transactions are processed.</span>
      </div>
    </section>
  );
}
