"use client";

import { useState } from "react";
import {
  House,
  Users,
  CalendarBlank,
  FileText,
  Gear,
  Bell,
  MagnifyingGlass,
  ArrowRight,
  CaretDown,
  CheckCircle,
  ClockCounterClockwise,
  Warning,
  UserCirclePlus,
  ArrowUp,
  ArrowDown,
  DotsThreeVertical,
  Stethoscope,
  ChartLineUp,
  ChatCircle,
  SignOut,
  User,
  X,
  Check,
  MapPin,
  VideoCamera,
  Phone,
} from "@phosphor-icons/react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────────────

const weekData = [
  { day: "Mon", completed: 4, cancelled: 1 },
  { day: "Tue", completed: 6, cancelled: 0 },
  { day: "Wed", completed: 5, cancelled: 1 },
  { day: "Thu", completed: 7, cancelled: 0 },
  { day: "Fri", completed: 3, cancelled: 0 },
];

const monthData = [
  { week: "W1", sessions: 18, referrals: 5 },
  { week: "W2", sessions: 22, referrals: 8 },
  { week: "W3", sessions: 19, referrals: 6 },
  { week: "W4", sessions: 26, referrals: 9 },
];

const kpis = [
  { label: "Active Clients",       value: "24",   delta: "+3",    up: true,  icon: Users,                sub: "since last month"  },
  { label: "This Week",            value: "8",    delta: "2 today", up: true, icon: CalendarBlank,       sub: "appointments"      },
  { label: "Pending Referrals",    value: "3",    delta: "New",   up: false, icon: UserCirclePlus,       sub: "awaiting response" },
  { label: "Avg. Session",         value: "52m",  delta: "+4m",   up: true,  icon: ClockCounterClockwise, sub: "vs last month"    },
];

const todayAppointments = [
  { time: "9:00 AM",  name: "Taylor Woods",  age: "5 YO",  service: "Occupational Therapy", type: "in-person", status: "confirmed",  initials: "TW", color: "info"    },
  { time: "10:30 AM", name: "Sofia Reyes",   age: "8 YO",  service: "Speech Therapy",        type: "telehealth", status: "confirmed", initials: "SR", color: "warning" },
  { time: "12:00 PM", name: "Lunch Break",   age: "",      service: "",                      type: "break",      status: "break",     initials: "",   color: "neutral" },
  { time: "1:30 PM",  name: "Marcus Kim",    age: "11 YO", service: "Psychology",            type: "in-person", status: "confirmed",  initials: "MK", color: "success" },
  { time: "3:00 PM",  name: "Aria Lowe",     age: "6 YO",  service: "Physiotherapy",         type: "telehealth", status: "pending",   initials: "AL", color: "info"    },
  { time: "4:30 PM",  name: "Leo Nguyen",    age: "9 YO",  service: "Occupational Therapy",  type: "in-person", status: "confirmed",  initials: "LN", color: "warning" },
];

const activeClients = [
  { initials: "TW", name: "Taylor Woods",   age: "5 YO",  specialty: "Occupational Therapy", sessions: 12, next: "Today",    progress: 80, color: "info"    },
  { initials: "SR", name: "Sofia Reyes",    age: "8 YO",  specialty: "Speech Therapy",        sessions: 7,  next: "Today",    progress: 55, color: "warning" },
  { initials: "MK", name: "Marcus Kim",     age: "11 YO", specialty: "Psychology",            sessions: 4,  next: "Today",    progress: 30, color: "success" },
  { initials: "AL", name: "Aria Lowe",      age: "6 YO",  specialty: "Physiotherapy",         sessions: 9,  next: "Tomorrow", progress: 65, color: "info"    },
  { initials: "LN", name: "Leo Nguyen",     age: "9 YO",  specialty: "Occupational Therapy",  sessions: 15, next: "Fri",      progress: 90, color: "warning" },
  { initials: "PS", name: "Priya Sharma",   age: "7 YO",  specialty: "Speech Therapy",        sessions: 3,  next: "Fri",      progress: 20, color: "success" },
];

const pendingReferrals = [
  { initials: "JC", name: "James Carter",   age: "12 YO", condition: "ADHD",          service: "Psychology",            urgency: "standard", received: "2h ago",  notes: "Referred by GP Dr. Patel. Family concerned about school performance and focus issues." },
  { initials: "EM", name: "Emma Mitchell",  age: "4 YO",  condition: "Developmental", service: "Occupational Therapy",  urgency: "urgent",   received: "Yesterday", notes: "Early intervention referral. Delayed motor milestones and sensory processing concerns." },
  { initials: "RB", name: "Ryan Brooks",    age: "7 YO",  condition: "ASD Level 2",   service: "Speech Therapy",        urgency: "standard", received: "2 days ago", notes: "Communication support required. Currently non-verbal in group settings." },
];

const recentActivity = [
  { type: "note",       text: "Progress note added for Taylor Woods",  time: "10 min ago",  icon: FileText    },
  { type: "match",      text: "New referral from Dr. Sarah Patel",      time: "2h ago",      icon: UserCirclePlus },
  { type: "completed",  text: "Session completed — Sofia Reyes",        time: "Yesterday",   icon: CheckCircle  },
  { type: "message",    text: "Message from Taylor's parent",           time: "Yesterday",   icon: ChatCircle   },
  { type: "report",     text: "Monthly report ready to review",         time: "2 days ago",  icon: ChartLineUp  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

type ColorVariant = "info" | "warning" | "success" | "neutral" | "error";

const colorMap: Record<ColorVariant, { bg: string; text: string; border: string }> = {
  info:    { bg: "var(--meddle-info-subtle)",    text: "var(--meddle-info)",    border: "rgba(44,130,197,0.2)"  },
  warning: { bg: "var(--meddle-warning-subtle)", text: "var(--meddle-warning)", border: "rgba(196,122,26,0.2)" },
  success: { bg: "var(--meddle-success-subtle)", text: "var(--meddle-success)", border: "rgba(61,139,47,0.2)"  },
  neutral: { bg: "var(--meddle-primary-muted)",  text: "var(--meddle-text-secondary)", border: "var(--meddle-border)" },
  error:   { bg: "var(--meddle-error-subtle)",   text: "var(--meddle-error)",   border: "rgba(196,49,75,0.2)"  },
};

function InitialsAvatar({ initials, color, size = "md" }: { initials: string; color: ColorVariant; size?: "sm" | "md" | "lg" }) {
  const c = colorMap[color];
  const sz = size === "sm" ? "w-8 h-8 text-[10px]" : size === "lg" ? "w-12 h-12 text-sm" : "w-10 h-10 text-xs";
  return (
    <div
      className={`${sz} rounded-xl flex items-center justify-center shrink-0`}
      style={{ background: c.bg, border: `1px solid ${c.border}` }}
    >
      <span className="mona-display" style={{ color: c.text }}>{initials}</span>
    </div>
  );
}

function StatusPill({ label, variant }: { label: string; variant: ColorVariant }) {
  const c = colorMap[variant];
  return (
    <span
      className="mona-semi text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
    >
      {label}
    </span>
  );
}

function Card({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-[var(--meddle-radius-card)] ${className}`}
      style={{
        background: "var(--meddle-surface-2)",
        border: "1px solid var(--meddle-divider)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const navItems = [
  { icon: House,          label: "Dashboard",   active: true  },
  { icon: Users,          label: "My Clients"               },
  { icon: CalendarBlank,  label: "Appointments"              },
  { icon: UserCirclePlus, label: "Referrals",   badge: 3     },
  { icon: FileText,       label: "Reports"                   },
  { icon: ChatCircle,     label: "Messages",    badge: 2     },
  { icon: Gear,           label: "Settings"                  },
];

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside
      className="shrink-0 flex flex-col m-3 sticky top-3 h-[calc(100vh-24px)] transition-all duration-300"
      style={{
        width: collapsed ? "68px" : "220px",
        background: "var(--meddle-surface)",
        border: "1px solid var(--meddle-divider)",
        borderRadius: "var(--meddle-radius-sidebar)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center py-7 px-4">
        <svg width="32" height="32" viewBox="0 0 73 41" fill="none">
          <path d="M6 34C6 34 14 8 20 8C26 8 26 34 32 34C38 34 38 8 44 8C50 8 50 34 56 34C62 34 67 20 67 20" stroke="var(--meddle-primary)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {!collapsed && (
          <span className="mona-display text-base ml-2.5" style={{ color: "var(--meddle-text-primary)" }}>
            meddle
          </span>
        )}
      </div>

      <div className="h-px mx-4" style={{ background: "var(--meddle-divider)" }} />

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
        {navItems.map(({ icon: Icon, label, active, badge }) => (
          <button
            key={label}
            className="relative flex items-center gap-3 px-3 py-2.5 rounded-[var(--meddle-radius-md)] w-full text-left transition-colors group"
            style={{
              background: active ? "var(--meddle-primary-transparent)" : "transparent",
            }}
            onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = "var(--meddle-primary-transparent)"; }}
            onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
          >
            <Icon
              size={18}
              weight={active ? "bold" : "regular"}
              style={{ color: active ? "var(--meddle-primary)" : "var(--meddle-text-secondary)", flexShrink: 0 }}
            />
            {!collapsed && (
              <span
                className={`text-sm transition-colors ${active ? "mona-semi-md" : "mona-semi"}`}
                style={{ color: active ? "var(--meddle-text-primary)" : "var(--meddle-text-secondary)" }}
              >
                {label}
              </span>
            )}
            {badge && (
              <span
                className="mona-semi-md text-[10px] absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
              >
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Practitioner profile */}
      <div className="h-px mx-4 mb-3" style={{ background: "var(--meddle-divider)" }} />
      <div className="px-3 pb-4">
        <button
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-[var(--meddle-radius-md)] transition-colors"
          style={{ background: "transparent" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--meddle-primary-transparent)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "var(--meddle-primary-muted)", border: "1px solid var(--meddle-border)" }}
          >
            <span className="mona-display text-[10px]" style={{ color: "var(--meddle-primary)" }}>DK</span>
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="mona-semi-md text-xs truncate" style={{ color: "var(--meddle-text-primary)" }}>Dr. Kim</span>
              <span className="mona-semi text-[10px] truncate" style={{ color: "var(--meddle-text-secondary)" }}>Occupational Therapist</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ onMenuToggle }: { onMenuToggle: () => void }) {
  return (
    <div
      className="sticky top-0 z-20 flex items-center gap-4 px-6 py-4"
      style={{
        background: "rgba(245,248,248,0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--meddle-divider)",
      }}
    >
      {/* Search */}
      <div
        className="flex items-center gap-2 flex-1 max-w-sm px-4 py-2 rounded-[var(--meddle-radius-btn-xl)]"
        style={{ background: "var(--meddle-primary-transparent)", border: "1px solid var(--meddle-border)" }}
      >
        <MagnifyingGlass size={15} style={{ color: "var(--meddle-text-secondary)" }} />
        <span className="mona-semi text-sm" style={{ color: "var(--meddle-text-secondary)" }}>
          Search clients, notes, referrals…
        </span>
        <span
          className="mona-semi text-[10px] ml-auto px-1.5 py-0.5 rounded-md"
          style={{ background: "var(--meddle-divider)", color: "var(--meddle-text-tertiary)" }}
        >
          ⌘K
        </span>
      </div>

      <div className="flex-1" />

      {/* Date */}
      <span className="mona-semi text-sm hidden lg:block" style={{ color: "var(--meddle-text-secondary)" }}>
        Thu, 17 Apr 2025
      </span>

      {/* Notification bell */}
      <button
        className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
        style={{ background: "var(--meddle-primary-transparent)", border: "1px solid var(--meddle-border)" }}
      >
        <Bell size={17} style={{ color: "var(--meddle-text-secondary)" }} />
        <span
          className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
          style={{ background: "var(--meddle-error)" }}
        />
      </button>

      {/* Avatar */}
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: "var(--meddle-primary-muted)", border: "1px solid var(--meddle-border)" }}
      >
        <span className="mona-display text-[11px]" style={{ color: "var(--meddle-primary)" }}>DK</span>
      </div>
    </div>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────

function KpiCard({ label, value, delta, up, icon: Icon, sub }: typeof kpis[0]) {
  return (
    <Card className="p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "var(--meddle-primary-muted)" }}
        >
          <Icon size={18} style={{ color: "var(--meddle-primary)" }} />
        </div>
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full"
          style={{
            background: up ? "var(--meddle-success-subtle)" : "var(--meddle-warning-subtle)",
            border: `1px solid ${up ? "rgba(61,139,47,0.15)" : "rgba(196,122,26,0.15)"}`,
          }}
        >
          {up ? <ArrowUp size={11} style={{ color: "var(--meddle-success)" }} /> : <ArrowDown size={11} style={{ color: "var(--meddle-warning)" }} />}
          <span className="mona-semi-md text-[10px]" style={{ color: up ? "var(--meddle-success)" : "var(--meddle-warning)" }}>
            {delta}
          </span>
        </div>
      </div>
      <div>
        <p className="mona-display text-2xl leading-none" style={{ color: "var(--meddle-text-primary)" }}>{value}</p>
        <p className="mona-semi text-xs mt-1" style={{ color: "var(--meddle-text-secondary)" }}>{label}</p>
        <p className="mona-semi text-[10px] mt-0.5" style={{ color: "var(--meddle-text-tertiary)" }}>{sub}</p>
      </div>
    </Card>
  );
}

// ─── Today's Schedule ─────────────────────────────────────────────────────────

const typeIcon: Record<string, React.ElementType> = {
  "in-person": MapPin,
  "telehealth": VideoCamera,
  "phone": Phone,
  "break": ClockCounterClockwise,
};

function TodaySchedule() {
  const now = "1:30 PM";
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div>
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Today's Schedule</h2>
          <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>Thursday, 17 April</p>
        </div>
        <button
          className="mona-semi text-xs flex items-center gap-1"
          style={{ color: "var(--meddle-primary)" }}
        >
          Full calendar <ArrowRight size={12} />
        </button>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <div className="flex flex-col py-2">
        {todayAppointments.map((appt, i) => {
          const isNow = appt.time === now;
          const isBreak = appt.type === "break";
          const TypeIcon = typeIcon[appt.type] || CalendarBlank;

          if (isBreak) return (
            <div key={i} className="flex items-center gap-3 px-5 py-2.5">
              <span className="mona-semi text-[10px] w-16 text-right shrink-0" style={{ color: "var(--meddle-text-tertiary)" }}>{appt.time}</span>
              <div className="w-px h-6 mx-1" style={{ background: "var(--meddle-divider)" }} />
              <span className="mona-semi text-xs" style={{ color: "var(--meddle-text-tertiary)" }}>{appt.name}</span>
            </div>
          );

          return (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-2.5 mx-2 rounded-xl transition-colors cursor-pointer"
              style={{
                background: isNow ? "var(--meddle-primary-transparent)" : "transparent",
                border: isNow ? "1px solid var(--meddle-border)" : "1px solid transparent",
              }}
            >
              <span className="mona-semi text-[10px] w-16 text-right shrink-0" style={{ color: isNow ? "var(--meddle-primary)" : "var(--meddle-text-tertiary)" }}>
                {appt.time}
              </span>
              <div className="w-px h-8 mx-1 rounded-full" style={{ background: isNow ? "var(--meddle-primary)" : "var(--meddle-divider)" }} />
              <InitialsAvatar initials={appt.initials} color={appt.color as ColorVariant} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="mona-semi-md text-sm truncate" style={{ color: "var(--meddle-text-primary)" }}>{appt.name}</p>
                <p className="mona-semi text-[10px] truncate" style={{ color: "var(--meddle-text-secondary)" }}>{appt.service}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="flex items-center gap-1 px-2 py-1 rounded-lg"
                  style={{ background: "var(--meddle-primary-muted)" }}
                >
                  <TypeIcon size={11} style={{ color: "var(--meddle-primary)" }} />
                  <span className="mona-semi text-[9px]" style={{ color: "var(--meddle-primary)" }}>
                    {appt.type === "in-person" ? "In-person" : "Telehealth"}
                  </span>
                </div>
                <StatusPill
                  label={appt.status === "confirmed" ? "Confirmed" : "Pending"}
                  variant={appt.status === "confirmed" ? "success" : "warning"}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ─── Active Clients ───────────────────────────────────────────────────────────

function ActiveClients() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div>
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Active Clients</h2>
          <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>24 total · 6 with appointments today</p>
        </div>
        <button className="mona-semi text-xs flex items-center gap-1" style={{ color: "var(--meddle-primary)" }}>
          All clients <ArrowRight size={12} />
        </button>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <div className="flex flex-col divide-y" style={{ borderColor: "var(--meddle-divider)" }}>
        {activeClients.map((client, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--meddle-primary-transparent)] transition-colors cursor-pointer">
            <InitialsAvatar initials={client.initials} color={client.color as ColorVariant} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="mona-semi-md text-sm truncate" style={{ color: "var(--meddle-text-primary)" }}>{client.name}</p>
                <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>{client.age}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "var(--meddle-divider)" }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${client.progress}%`, background: "var(--meddle-primary)" }}
                  />
                </div>
                <span className="mona-semi text-[9px] shrink-0" style={{ color: "var(--meddle-text-tertiary)" }}>
                  {client.sessions} sessions
                </span>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>Next</p>
              <p className="mona-semi-md text-xs" style={{ color: client.next === "Today" ? "var(--meddle-primary)" : "var(--meddle-text-secondary)" }}>
                {client.next}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ─── Pending Referrals ────────────────────────────────────────────────────────

function PendingReferrals() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-6 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Pending Referrals</h2>
          <span
            className="mona-semi-md text-[10px] px-2 py-0.5 rounded-full"
            style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
          >
            {pendingReferrals.length} new
          </span>
        </div>
        <button className="mona-semi text-xs flex items-center gap-1" style={{ color: "var(--meddle-primary)" }}>
          View all <ArrowRight size={12} />
        </button>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <div className="flex flex-col gap-0">
        {pendingReferrals.map((ref, i) => (
          <div key={i}>
            {/* Row */}
            <button
              className="w-full flex items-center gap-4 px-6 py-4 text-left transition-colors"
              style={{ background: expanded === i ? "var(--meddle-primary-transparent)" : "transparent" }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <InitialsAvatar initials={ref.initials} color={ref.urgency === "urgent" ? "error" : "info"} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="mona-semi-md text-sm" style={{ color: "var(--meddle-text-primary)" }}>{ref.name}</p>
                  <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>{ref.age}</span>
                  {ref.urgency === "urgent" && (
                    <StatusPill label="Urgent" variant="error" />
                  )}
                </div>
                <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>
                  {ref.condition} · {ref.service}
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-3">
                <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>{ref.received}</span>
                <CaretDown
                  size={14}
                  style={{
                    color: "var(--meddle-text-secondary)",
                    transform: expanded === i ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 200ms",
                  }}
                />
              </div>
            </button>

            {/* Expanded detail */}
            {expanded === i && (
              <div
                className="px-6 pb-5"
                style={{ background: "var(--meddle-primary-transparent)" }}
              >
                {/* Notes */}
                <div
                  className="rounded-[var(--meddle-radius-card-inner)] p-4 mb-4"
                  style={{ background: "var(--meddle-surface-2)", border: "1px solid var(--meddle-border)" }}
                >
                  <p className="mona-semi text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--meddle-text-tertiary)" }}>Referral Notes</p>
                  <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-source-serif)", color: "var(--meddle-text-secondary)", fontWeight: 300 }}>
                    {ref.notes}
                  </p>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2 justify-end">
                  <button
                    className="flex items-center gap-2 px-4 h-9 rounded-[var(--meddle-radius-btn)] mona-semi text-sm transition-colors"
                    style={{ background: "var(--meddle-error-subtle)", border: "1px solid rgba(196,49,75,0.2)", color: "var(--meddle-error)" }}
                  >
                    <X size={14} /> Decline
                  </button>
                  <button
                    className="flex items-center gap-2 px-4 h-9 rounded-[var(--meddle-radius-btn)] mona-semi text-sm transition-colors"
                    style={{ background: "var(--meddle-primary-muted)", border: "1px solid var(--meddle-border)", color: "var(--meddle-primary-active)" }}
                  >
                    Request info
                  </button>
                  <button
                    className="flex items-center gap-2 px-4 h-9 rounded-[var(--meddle-radius-btn)] mona-semi-md text-sm transition-colors"
                    style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
                  >
                    <Check size={14} /> Accept client
                  </button>
                </div>
              </div>
            )}

            {i < pendingReferrals.length - 1 && (
              <div className="h-px mx-6" style={{ background: "var(--meddle-divider)" }} />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

// ─── Sessions Chart ───────────────────────────────────────────────────────────

function SessionsChart() {
  return (
    <Card className="p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Sessions Overview</h2>
          <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>Last 4 weeks</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--meddle-primary)" }} />
            <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-secondary)" }}>Sessions</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--meddle-info)" }} />
            <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-secondary)" }}>Referrals</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={140}>
        <AreaChart data={monthData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id="sessions-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--meddle-primary)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--meddle-primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="referrals-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--meddle-info)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="var(--meddle-info)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--meddle-divider)" />
          <XAxis dataKey="week" tick={{ fontSize: 10, fontFamily: "inherit", fill: "var(--meddle-text-tertiary)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fontFamily: "inherit", fill: "var(--meddle-text-tertiary)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: "var(--meddle-surface-2)", border: "1px solid var(--meddle-border)", borderRadius: "12px", fontSize: 12 }}
            labelStyle={{ color: "var(--meddle-text-secondary)", fontWeight: 500 }}
          />
          <Area type="monotone" dataKey="sessions" stroke="var(--meddle-primary)" strokeWidth={2} fill="url(#sessions-grad)" dot={false} />
          <Area type="monotone" dataKey="referrals" stroke="var(--meddle-info)" strokeWidth={2} fill="url(#referrals-grad)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}

// ─── Activity Feed ────────────────────────────────────────────────────────────

function ActivityFeed() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="px-5 pt-5 pb-4">
        <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Recent Activity</h2>
      </div>
      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />
      <div className="flex flex-col py-2">
        {recentActivity.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="flex items-start gap-3 px-5 py-3 hover:bg-[var(--meddle-primary-transparent)] transition-colors cursor-pointer">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: "var(--meddle-primary-muted)" }}
              >
                <Icon size={14} style={{ color: "var(--meddle-primary)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="mona-semi text-xs leading-snug" style={{ color: "var(--meddle-text-primary)" }}>{item.text}</p>
                <p className="mona-semi text-[10px] mt-0.5" style={{ color: "var(--meddle-text-tertiary)" }}>{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PractitionerDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--meddle-bg)" }}>
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        <main className="flex-1 overflow-y-auto">
          <div className="px-6 py-6 max-w-[1200px] mx-auto flex flex-col gap-6">

            {/* Welcome */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="mona-display text-2xl leading-tight" style={{ color: "var(--meddle-text-primary)" }}>
                  Good morning, Dr. Kim
                </h1>
                <p className="mona-semi text-sm mt-1" style={{ color: "var(--meddle-text-secondary)" }}>
                  You have <strong className="mona-semi-md" style={{ color: "var(--meddle-text-primary)" }}>5 appointments</strong> today and <strong className="mona-semi-md" style={{ color: "var(--meddle-primary)" }}>3 referrals</strong> awaiting your response.
                </p>
              </div>
              <button
                className="flex items-center gap-2 px-4 h-9 rounded-[var(--meddle-radius-btn)] mona-semi-md text-sm"
                style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
              >
                <UserCirclePlus size={15} />
                New referral
              </button>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
            </div>

            {/* Two-column: Schedule + Clients */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TodaySchedule />
              <ActiveClients />
            </div>

            {/* Full-width: Pending referrals */}
            <PendingReferrals />

            {/* Two-column: Chart + Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
              <SessionsChart />
              <ActivityFeed />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
