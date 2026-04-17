"use client";

import { useState } from "react";
import {
  House,
  Users,
  CalendarBlank,
  ChartBar,
  Gear,
  Bell,
  MagnifyingGlass,
  ArrowUp,
  ArrowDown,
  DotsThree,
  CaretUpDown,
  ArrowLineLeft,
  Stethoscope,
  ClockCounterClockwise,
  CheckCircle,
  Warning,
  UserCirclePlus,
} from "@phosphor-icons/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────
type NavItem = { icon: React.ElementType; label: string; active?: boolean; badge?: number };

// ─── Data ─────────────────────────────────────────────────────────────────────
const areaData = [
  { month: "Jan", referrals: 18, matched: 12 },
  { month: "Feb", referrals: 24, matched: 17 },
  { month: "Mar", referrals: 20, matched: 15 },
  { month: "Apr", referrals: 30, matched: 22 },
  { month: "May", referrals: 27, matched: 20 },
  { month: "Jun", referrals: 35, matched: 28 },
  { month: "Jul", referrals: 40, matched: 31 },
  { month: "Aug", referrals: 38, matched: 30 },
];

const barData = [
  { day: "Mon", sessions: 8 },
  { day: "Tue", sessions: 14 },
  { day: "Wed", sessions: 11 },
  { day: "Thu", sessions: 17 },
  { day: "Fri", sessions: 13 },
  { day: "Sat", sessions: 5 },
  { day: "Sun", sessions: 3 },
];

const patients = [
  { name: "Taylor Woods",   age: "5 YO",   specialty: "Occupational Therapy", status: "Escalated",  date: "28 Jan", days: 44 },
  { name: "Sofia Reyes",    age: "8 YO",   specialty: "Speech Therapy",        status: "In Review",  date: "14 Feb", days: 22 },
  { name: "Marcus Kim",     age: "11 YO",  specialty: "Psychology",            status: "Escalated",  date: "3 Mar",  days: 11 },
  { name: "Aria Lowe",      age: "6 YO",   specialty: "Physiotherapy",         status: "New",        date: "9 Mar",  days: 5  },
  { name: "Leo Nguyen",     age: "9 YO",   specialty: "Occupational Therapy",  status: "Matched",    date: "1 Apr",  days: 3  },
  { name: "Priya Sharma",   age: "7 YO",   specialty: "Speech Therapy",        status: "In Review",  date: "4 Apr",  days: 2  },
  { name: "James Carter",   age: "12 YO",  specialty: "Psychology",            status: "New",        date: "6 Apr",  days: 1  },
];

const kpis = [
  { label: "Total Referrals",    value: "192",  delta: "+12%", up: true,  icon: UserCirclePlus,       sub: "vs last month" },
  { label: "Matched Patients",   value: "155",  delta: "+8%",  up: true,  icon: CheckCircle,          sub: "vs last month" },
  { label: "Avg. Wait (days)",   value: "11.4", delta: "-3d",  up: true,  icon: ClockCounterClockwise, sub: "vs last month" },
  { label: "Escalations",        value: "23",   delta: "+4",   up: false, icon: Warning,              sub: "vs last month" },
];

const statusStyles: Record<string, string> = {
  "Escalated":  "bg-[var(--meddle-warning-subtle)] border border-[rgba(196,122,26,0.2)] text-[var(--meddle-warning)]",
  "In Review":  "bg-[var(--meddle-info-subtle)] border border-[rgba(44,130,197,0.2)] text-[var(--meddle-info)]",
  "New":        "bg-[#edf7f1] border border-[rgba(34,139,72,0.2)] text-[#228b48]",
  "Matched":    "bg-[var(--meddle-primary-muted)] border border-[var(--meddle-border)] text-[var(--meddle-primary-active)]",
};

const navTop: NavItem[] = [
  { icon: House,         label: "Dashboard",    active: true },
  { icon: Users,         label: "Patients",     badge: 7 },
  { icon: Stethoscope,   label: "Triage",       badge: 3 },
  { icon: CalendarBlank, label: "Schedule" },
  { icon: ChartBar,      label: "Analytics" },
];

const navBottom: NavItem[] = [
  { icon: Gear, label: "Settings" },
  { icon: Bell, label: "Notifications", badge: 5 },
];

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = () => (
  <svg width="72" height="40" viewBox="0 0 73 41" fill="none">
    <path d="M6 34C6 34 14 8 20 8C26 8 26 34 32 34C38 34 38 8 44 8C50 8 50 34 56 34C62 34 67 20 67 20"
      stroke="#168f9c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Nav Link ─────────────────────────────────────────────────────────────────
function NavLink({ icon: Icon, label, active, badge }: NavItem) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors group ${
      active ? "bg-[var(--meddle-primary-transparent)]" : "hover:bg-[var(--meddle-primary-transparent)]"
    }`}>
      <Icon size={16} weight={active ? "bold" : "regular"} className="text-[var(--meddle-text-primary)] shrink-0" />
      <span className={`flex-1 text-sm text-[var(--meddle-text-primary)] ${active ? "mona-semi-md" : "mona-semi"}`}>
        {label}
      </span>
      {badge && (
        <span className="mona-semi-md text-[10px] bg-[var(--meddle-primary)] text-[var(--meddle-text-on-primary)] rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
          {badge}
        </span>
      )}
    </button>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar() {
  return (
    <aside className="w-[240px] shrink-0 flex flex-col bg-[var(--meddle-surface)] backdrop-blur-md rounded-[var(--meddle-radius-sidebar)] m-3 sticky top-3 h-[calc(100vh-24px)]">
      <div className="flex items-center justify-center py-8 shrink-0"><Logo /></div>

      <nav className="flex flex-col gap-1 px-4 flex-1 overflow-y-auto">
        {navTop.map((item) => <NavLink key={item.label} {...item} />)}
      </nav>

      <div className="px-4 pb-6 flex flex-col gap-1 shrink-0 border-t border-[var(--meddle-divider)] pt-4">
        {navBottom.map((item) => <NavLink key={item.label} {...item} />)}
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left hover:bg-[var(--meddle-primary-transparent)] transition-colors">
          <ArrowLineLeft size={16} className="text-[var(--meddle-text-secondary)]" />
          <span className="mona-semi text-sm text-[var(--meddle-text-secondary)]">Collapse</span>
        </button>
      </div>
    </aside>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
function KpiCard({ label, value, delta, up, icon: Icon, sub }: typeof kpis[0]) {
  return (
    <div className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border border-[var(--meddle-glass-border)] rounded-[var(--meddle-radius-card)] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="mona-semi text-xs text-[var(--meddle-text-secondary)] uppercase tracking-wide">{label}</span>
        <div className="w-8 h-8 rounded-lg bg-[var(--meddle-primary-transparent)] flex items-center justify-center">
          <Icon size={16} className="text-[var(--meddle-primary)]" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="mona-display text-3xl text-[var(--meddle-text-primary)]">{value}</span>
        <span className={`inline-flex items-center gap-1 mona-semi-md text-xs px-2 py-1 rounded-full ${
          up ? "bg-[#edf7f1] text-[#228b48]" : "bg-[var(--meddle-warning-subtle)] text-[var(--meddle-warning)]"
        }`}>
          {up ? <ArrowUp size={10} weight="bold" /> : <ArrowDown size={10} weight="bold" />}
          {delta}
        </span>
      </div>
      <span className="mona-semi text-[11px] text-[var(--meddle-text-secondary)]">{sub}</span>
    </div>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[var(--meddle-border)] rounded-xl px-3 py-2 shadow-md">
      <p className="mona-semi-md text-xs text-[var(--meddle-text-primary)] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="mona-semi text-[11px]" style={{ color: p.color }}>
          {p.name}: <span className="mona-semi-md">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

// ─── Status Pill ──────────────────────────────────────────────────────────────
function StatusPill({ status }: { status: string }) {
  return (
    <span className={`mona-semi text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyles[status] ?? ""}`}>
      {status}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [sortAsc, setSortAsc] = useState(true);

  return (
    <div className="flex h-screen bg-[var(--meddle-bg)] overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1024px] mx-auto px-8 pb-16">

          {/* ── Topbar ── */}
          <div className="flex items-center justify-between pt-8 pb-6 sticky top-0 bg-[var(--meddle-bg)]/80 backdrop-blur-xl border-b border-[var(--meddle-divider)] z-10">
            <div>
              <h1 className="mona-display text-2xl text-[var(--meddle-text-primary)]">Dashboard</h1>
              <p className="mona-semi text-sm text-[var(--meddle-text-secondary)] mt-0.5">
                Welcome back — here's what's happening today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-[var(--meddle-primary-transparent)] rounded-[var(--meddle-radius-btn-xl)] px-4 py-2.5">
                <MagnifyingGlass size={15} className="text-[var(--meddle-text-secondary)]" />
                <input
                  placeholder="Search patients..."
                  className="mona-semi text-sm text-[var(--meddle-text-primary)] bg-transparent outline-none placeholder:text-[var(--meddle-text-secondary)] w-40"
                />
              </div>
              <div className="relative">
                <button className="w-9 h-9 rounded-[var(--meddle-radius-sm)] bg-[var(--meddle-primary-transparent)] flex items-center justify-center hover:bg-[var(--meddle-primary-muted)] transition-colors">
                  <Bell size={16} className="text-[var(--meddle-text-primary)]" />
                </button>
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--meddle-warning)]" />
              </div>
              <div className="w-9 h-9 rounded-[var(--meddle-radius-sm)] bg-[var(--meddle-info-subtle)] flex items-center justify-center">
                <span className="mona-display text-xs text-[var(--meddle-info)]">DR</span>
              </div>
            </div>
          </div>

          {/* ── KPIs ── */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
          </div>

          {/* ── Charts row ── */}
          <div className="grid grid-cols-3 gap-4 mb-6">

            {/* Area chart — 2/3 width */}
            <div className="col-span-2 bg-[var(--meddle-glass-bg)] backdrop-blur-xl border border-[var(--meddle-glass-border)] rounded-[var(--meddle-radius-card)] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="mona-display text-sm text-[var(--meddle-text-primary)]">Referrals vs Matched</h3>
                  <p className="mona-semi text-[11px] text-[var(--meddle-text-secondary)] mt-0.5">Jan – Aug 2025</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 mona-semi text-[11px] text-[var(--meddle-text-secondary)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--meddle-primary)]" />
                    Referrals
                  </span>
                  <span className="flex items-center gap-1.5 mona-semi text-[11px] text-[var(--meddle-text-secondary)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--meddle-info)]" />
                    Matched
                  </span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={areaData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="gradReferrals" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#168f9c" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#168f9c" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradMatched" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2c82c5" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2c82c5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8e8" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "var(--font-mona-sans)", fill: "#6e6d67" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "var(--font-mona-sans)", fill: "#6e6d67" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="referrals" stroke="#168f9c" strokeWidth={2} fill="url(#gradReferrals)" dot={false} />
                  <Area type="monotone" dataKey="matched" stroke="#2c82c5" strokeWidth={2} fill="url(#gradMatched)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Bar chart — 1/3 width */}
            <div className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border border-[var(--meddle-glass-border)] rounded-[var(--meddle-radius-card)] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <div className="mb-4">
                <h3 className="mona-display text-sm text-[var(--meddle-text-primary)]">Sessions This Week</h3>
                <p className="mona-semi text-[11px] text-[var(--meddle-text-secondary)] mt-0.5">Daily breakdown</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8e8" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: "var(--font-mona-sans)", fill: "#6e6d67" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fontFamily: "var(--font-mona-sans)", fill: "#6e6d67" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="sessions" fill="#168f9c" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Patient Table ── */}
          <div className="bg-[var(--meddle-surface)] backdrop-blur-md border border-[var(--meddle-border)] rounded-[var(--meddle-radius-card)] shadow-[0_1px_4px_rgba(0,0,0,0.04)] overflow-hidden">
            {/* Table header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--meddle-divider)]">
              <div>
                <h3 className="mona-display text-sm text-[var(--meddle-text-primary)]">Recent Triage Cases</h3>
                <p className="mona-semi text-[11px] text-[var(--meddle-text-secondary)] mt-0.5">{patients.length} cases · last updated today</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="mona-semi text-xs text-[var(--meddle-primary-active)] bg-[#e8f4f5] px-3 py-1.5 rounded-lg hover:bg-[var(--meddle-primary-muted)] transition-colors">
                  Export
                </button>
                <button className="mona-semi-md text-xs text-[var(--meddle-text-on-primary)] bg-[var(--meddle-primary)] px-3 py-1.5 rounded-lg hover:bg-[var(--meddle-primary-active)] transition-colors">
                  Add Case
                </button>
              </div>
            </div>

            {/* Table */}
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--meddle-divider)]">
                  {["Patient", "Specialty", "Status", "Referred", "Wait"].map((h) => (
                    <th key={h} className="text-left px-5 py-3">
                      <button
                        onClick={() => setSortAsc(!sortAsc)}
                        className="inline-flex items-center gap-1 mona-semi text-[11px] text-[var(--meddle-text-secondary)] uppercase tracking-wide hover:text-[var(--meddle-text-primary)] transition-colors"
                      >
                        {h}
                        <CaretUpDown size={11} className="opacity-40" />
                      </button>
                    </th>
                  ))}
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {patients.map((p, i) => (
                  <tr
                    key={p.name}
                    className={`border-b border-[var(--meddle-divider)] last:border-0 hover:bg-[var(--meddle-primary-transparent)] transition-colors`}
                  >
                    {/* Patient */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-[10px] bg-[var(--meddle-info-subtle)] flex items-center justify-center shrink-0">
                          <span className="mona-display text-[10px] text-[var(--meddle-info)]">
                            {p.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">{p.name}</p>
                          <p className="mona-semi text-[10px] text-[var(--meddle-text-secondary)]">{p.age}</p>
                        </div>
                      </div>
                    </td>
                    {/* Specialty */}
                    <td className="px-5 py-3">
                      <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">{p.specialty}</span>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-3">
                      <StatusPill status={p.status} />
                    </td>
                    {/* Date */}
                    <td className="px-5 py-3">
                      <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">{p.date}</span>
                    </td>
                    {/* Wait */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[60px] h-1.5 rounded-full bg-[var(--meddle-primary-transparent)] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--meddle-primary)]"
                            style={{ width: `${Math.min((p.days / 50) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="mona-semi text-[10px] text-[var(--meddle-text-secondary)] whitespace-nowrap">
                          {p.days}d
                        </span>
                      </div>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-3">
                      <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-[var(--meddle-primary-transparent)] transition-colors">
                        <DotsThree size={16} weight="bold" className="text-[var(--meddle-text-secondary)]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--meddle-divider)]">
              <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">
                Showing {patients.length} of 192 cases
              </span>
              <div className="flex items-center gap-1">
                {["←", "1", "2", "3", "→"].map((p) => (
                  <button
                    key={p}
                    className={`w-7 h-7 rounded-lg mona-semi text-xs transition-colors ${
                      p === "1"
                        ? "bg-[var(--meddle-primary)] text-[var(--meddle-text-on-primary)]"
                        : "text-[var(--meddle-text-secondary)] hover:bg-[var(--meddle-primary-transparent)]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
