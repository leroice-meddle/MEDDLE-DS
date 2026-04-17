"use client";

import { useState } from "react";
import {
  House, Users, CalendarBlank, FileText, Gear, Bell,
  MagnifyingGlass, ArrowRight, CaretDown, CheckCircle,
  ClockCounterClockwise, Warning, UserCirclePlus, ArrowUp, ArrowDown,
  ChartLineUp, ChatCircle, X, Check, MapPin, VideoCamera, List,
} from "@phosphor-icons/react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────────────

const monthData = [
  { week: "W1", sessions: 18, referrals: 5 },
  { week: "W2", sessions: 22, referrals: 8 },
  { week: "W3", sessions: 19, referrals: 6 },
  { week: "W4", sessions: 26, referrals: 9 },
];

const kpis = [
  { label: "Active Clients",    value: "24",  delta: "+3",     up: true,  icon: Users,                 sub: "since last month"  },
  { label: "This Week",         value: "8",   delta: "2 today",up: true,  icon: CalendarBlank,         sub: "appointments"      },
  { label: "Pending Referrals", value: "3",   delta: "New",    up: false, icon: UserCirclePlus,        sub: "awaiting response" },
  { label: "Avg. Session",      value: "52m", delta: "+4m",    up: true,  icon: ClockCounterClockwise, sub: "vs last month"     },
];

const todayAppointments = [
  { time: "9:00 AM",  name: "Taylor Woods", age: "5 YO",  service: "Occupational Therapy", type: "in-person",  status: "confirmed", initials: "TW", color: "info"    },
  { time: "10:30 AM", name: "Sofia Reyes",  age: "8 YO",  service: "Speech Therapy",       type: "telehealth", status: "confirmed", initials: "SR", color: "warning" },
  { time: "12:00 PM", name: "Lunch Break",  age: "",      service: "",                     type: "break",      status: "break",     initials: "",   color: "neutral" },
  { time: "1:30 PM",  name: "Marcus Kim",   age: "11 YO", service: "Psychology",           type: "in-person",  status: "confirmed", initials: "MK", color: "success" },
  { time: "3:00 PM",  name: "Aria Lowe",    age: "6 YO",  service: "Physiotherapy",        type: "telehealth", status: "pending",   initials: "AL", color: "info"    },
  { time: "4:30 PM",  name: "Leo Nguyen",   age: "9 YO",  service: "Occupational Therapy", type: "in-person",  status: "confirmed", initials: "LN", color: "warning" },
];

const activeClients = [
  { initials: "TW", name: "Taylor Woods", age: "5 YO",  sessions: 12, next: "Today",    progress: 80, color: "info"    },
  { initials: "SR", name: "Sofia Reyes",  age: "8 YO",  sessions: 7,  next: "Today",    progress: 55, color: "warning" },
  { initials: "MK", name: "Marcus Kim",   age: "11 YO", sessions: 4,  next: "Today",    progress: 30, color: "success" },
  { initials: "AL", name: "Aria Lowe",    age: "6 YO",  sessions: 9,  next: "Tomorrow", progress: 65, color: "info"    },
  { initials: "LN", name: "Leo Nguyen",   age: "9 YO",  sessions: 15, next: "Fri",      progress: 90, color: "warning" },
  { initials: "PS", name: "Priya Sharma", age: "7 YO",  sessions: 3,  next: "Fri",      progress: 20, color: "success" },
];

const pendingReferrals = [
  { initials: "JC", name: "James Carter",  age: "12 YO", condition: "ADHD",          service: "Psychology",           urgency: "standard", received: "2h ago",     notes: "Referred by GP Dr. Patel. Family concerned about school performance and focus issues." },
  { initials: "EM", name: "Emma Mitchell", age: "4 YO",  condition: "Developmental", service: "Occupational Therapy", urgency: "urgent",   received: "Yesterday",   notes: "Early intervention referral. Delayed motor milestones and sensory processing concerns." },
  { initials: "RB", name: "Ryan Brooks",   age: "7 YO",  condition: "ASD Level 2",   service: "Speech Therapy",       urgency: "standard", received: "2 days ago",  notes: "Communication support required. Currently non-verbal in group settings." },
];

const recentActivity = [
  { text: "Progress note added for Taylor Woods", time: "10 min ago", icon: FileText       },
  { text: "New referral from Dr. Sarah Patel",    time: "2h ago",     icon: UserCirclePlus },
  { text: "Session completed — Sofia Reyes",      time: "Yesterday",  icon: CheckCircle    },
  { text: "Message from Taylor's parent",         time: "Yesterday",  icon: ChatCircle     },
  { text: "Monthly report ready to review",       time: "2 days ago", icon: ChartLineUp    },
];

// ─── Design tokens ────────────────────────────────────────────────────────────

type ColorVariant = "info" | "warning" | "success" | "neutral" | "error";

const colorMap: Record<ColorVariant, { bg: string; text: string; border: string }> = {
  info:    { bg: "var(--meddle-info-subtle)",    text: "var(--meddle-info)",    border: "rgba(44,130,197,0.18)"  },
  warning: { bg: "var(--meddle-warning-subtle)", text: "var(--meddle-warning)", border: "rgba(196,122,26,0.18)" },
  success: { bg: "var(--meddle-success-subtle)", text: "var(--meddle-success)", border: "rgba(61,139,47,0.18)"  },
  neutral: { bg: "var(--meddle-primary-muted)",  text: "var(--meddle-text-secondary)", border: "var(--meddle-border)" },
  error:   { bg: "var(--meddle-error-subtle)",   text: "var(--meddle-error)",   border: "rgba(196,49,75,0.18)"  },
};

// Shared focus ring class — applied to all interactive elements
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--meddle-primary)] focus-visible:ring-offset-1";

// ─── Atoms ────────────────────────────────────────────────────────────────────

function InitialsAvatar({ initials, color, size = "md" }: { initials: string; color: ColorVariant; size?: "sm" | "md" | "lg" }) {
  const c = colorMap[color];
  const sz = size === "sm" ? "w-8 h-8 text-[10px]" : size === "lg" ? "w-12 h-12 text-sm" : "w-10 h-10 text-xs";
  return (
    <div
      aria-hidden="true"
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

// Card with full dark-mode & focus-offset support
function Card({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-[var(--meddle-radius-card)] ${className}`}
      style={{ background: "var(--meddle-surface-2)", border: "1px solid var(--meddle-divider)", ...style }}
    >
      {children}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const navItems = [
  { icon: House,          label: "Dashboard",   href: "/practitioner/dashboard", active: true  },
  { icon: Users,          label: "My Clients",  href: "#"                                       },
  { icon: CalendarBlank,  label: "Appointments",href: "#"                                       },
  { icon: UserCirclePlus, label: "Referrals",   href: "#", badge: 3                            },
  { icon: FileText,       label: "Reports",     href: "#"                                       },
  { icon: ChatCircle,     label: "Messages",    href: "#", badge: 2                            },
  { icon: Gear,           label: "Settings",    href: "#"                                       },
];

function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside
      aria-label="Main navigation"
      className="shrink-0 flex flex-col m-3 sticky top-3 h-[calc(100vh-24px)] transition-[width] duration-300 ease-out"
      style={{
        width: collapsed ? "64px" : "212px",
        background: "var(--meddle-surface)",
        border: "1px solid var(--meddle-divider)",
        borderRadius: "var(--meddle-radius-sidebar)",
      }}
    >
      {/* Logo + collapse toggle */}
      <div className="flex items-center justify-between py-6 px-4 min-h-[72px]">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 73 41" fill="none" className="shrink-0">
            <path d="M6 34C6 34 14 8 20 8C26 8 26 34 32 34C38 34 38 8 44 8C50 8 50 34 56 34C62 34 67 20 67 20" stroke="var(--meddle-primary)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {!collapsed && (
            <span className="mona-display text-base whitespace-nowrap" style={{ color: "var(--meddle-text-primary)" }}>meddle</span>
          )}
        </div>
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing} shrink-0`}
        >
          <List size={15} style={{ color: "var(--meddle-text-secondary)" }} />
        </button>
      </div>

      <div className="h-px mx-3" style={{ background: "var(--meddle-divider)" }} />

      {/* Nav */}
      <nav aria-label="Sidebar navigation" className="flex flex-col gap-0.5 px-2 py-3 flex-1 overflow-hidden">
        {navItems.map(({ icon: Icon, label, active, badge }) => (
          <a
            key={label}
            href="#"
            aria-label={badge ? `${label} — ${badge} unread` : label}
            aria-current={active ? "page" : undefined}
            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-[var(--meddle-radius-md)] min-h-[44px] transition-colors ${focusRing}
              ${active
                ? "bg-[var(--meddle-primary-transparent)]"
                : "hover:bg-[var(--meddle-primary-transparent)]"}`}
          >
            <Icon
              size={18}
              weight={active ? "bold" : "regular"}
              aria-hidden="true"
              style={{ color: active ? "var(--meddle-primary)" : "var(--meddle-text-secondary)", flexShrink: 0 }}
            />
            {!collapsed && (
              <span
                className={`text-sm truncate ${active ? "mona-semi-md" : "mona-semi"}`}
                style={{ color: active ? "var(--meddle-text-primary)" : "var(--meddle-text-secondary)" }}
              >
                {label}
              </span>
            )}
            {badge && (
              <span
                aria-hidden="true"
                className="mona-semi-md text-[10px] absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center tabular-nums"
                style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
              >
                {badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      {/* Profile */}
      <div className="h-px mx-3 mb-2" style={{ background: "var(--meddle-divider)" }} />
      <div className="px-2 pb-3">
        <a
          href="#"
          aria-label="Dr. Kim profile — Occupational Therapist"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--meddle-radius-md)] min-h-[44px] transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
        >
          <div
            aria-hidden="true"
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
        </a>
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ onMenuToggle }: { onMenuToggle: () => void }) {
  return (
    <div
      role="banner"
      className="sticky top-0 z-20 flex items-center gap-3 px-5 py-3"
      style={{
        background: "color-mix(in srgb, var(--meddle-bg) 88%, transparent)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--meddle-divider)",
        minHeight: "60px",
      }}
    >
      {/* Mobile menu */}
      <button
        type="button"
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
        style={{ border: "1px solid var(--meddle-border)" }}
      >
        <List size={18} aria-hidden="true" style={{ color: "var(--meddle-text-secondary)" }} />
      </button>

      {/* Search */}
      <button
        type="button"
        aria-label="Search clients, notes and referrals"
        className={`flex items-center gap-2 flex-1 max-w-sm px-4 py-2.5 rounded-[var(--meddle-radius-btn-xl)] min-h-[44px] transition-colors hover:bg-[var(--meddle-primary-subtle)] ${focusRing}`}
        style={{ background: "var(--meddle-primary-transparent)", border: "1px solid var(--meddle-border)" }}
      >
        <MagnifyingGlass size={15} aria-hidden="true" style={{ color: "var(--meddle-text-secondary)" }} />
        <span className="mona-semi text-sm flex-1 text-left" style={{ color: "var(--meddle-text-secondary)" }}>
          Search clients, notes, referrals…
        </span>
        <kbd
          aria-label="Keyboard shortcut: Command K"
          className="mona-semi text-[10px] px-1.5 py-0.5 rounded-md hidden sm:inline"
          style={{ background: "var(--meddle-divider)", color: "var(--meddle-text-tertiary)" }}
        >
          ⌘K
        </kbd>
      </button>

      <div className="flex-1" />

      {/* Date */}
      <time dateTime="2025-04-17" className="mona-semi text-sm hidden lg:block" style={{ color: "var(--meddle-text-secondary)" }}>
        Thu, 17 Apr 2025
      </time>

      {/* Notifications */}
      <button
        type="button"
        aria-label="Notifications — 1 unread"
        className={`relative w-11 h-11 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
        style={{ border: "1px solid var(--meddle-border)" }}
      >
        <Bell size={17} aria-hidden="true" style={{ color: "var(--meddle-text-secondary)" }} />
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 w-2 h-2 rounded-full"
          style={{ background: "var(--meddle-error)" }}
        />
      </button>

      {/* Avatar */}
      <a
        href="#"
        aria-label="View Dr. Kim profile"
        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors hover:bg-[var(--meddle-primary-muted)] ${focusRing}`}
        style={{ background: "var(--meddle-primary-muted)", border: "1px solid var(--meddle-border)" }}
      >
        <span className="mona-display text-[11px]" style={{ color: "var(--meddle-primary)" }}>DK</span>
      </a>
    </div>
  );
}

// ─── KPI card ─────────────────────────────────────────────────────────────────

function KpiCard({ label, value, delta, up, icon: Icon, sub }: typeof kpis[0]) {
  return (
    <Card className="p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-xl flex items-center justify-center"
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
          {up
            ? <ArrowUp size={11} aria-hidden="true" style={{ color: "var(--meddle-success)" }} />
            : <ArrowDown size={11} aria-hidden="true" style={{ color: "var(--meddle-warning)" }} />}
          <span className="mona-semi-md text-[10px] tabular-nums" style={{ color: up ? "var(--meddle-success)" : "var(--meddle-warning)" }}>
            {delta}
          </span>
        </div>
      </div>
      <div>
        <p className="mona-display text-2xl leading-none tabular-nums" style={{ color: "var(--meddle-text-primary)" }}>{value}</p>
        <p className="mona-semi text-xs mt-1" style={{ color: "var(--meddle-text-secondary)" }}>{label}</p>
        <p className="mona-semi text-[10px] mt-0.5" style={{ color: "var(--meddle-text-tertiary)" }}>{sub}</p>
      </div>
    </Card>
  );
}

// ─── Today's Schedule ─────────────────────────────────────────────────────────

function TodaySchedule() {
  const typeLabel: Record<string, string> = { "in-person": "In-person", "telehealth": "Telehealth", "break": "Break" };
  const typeIcon: Record<string, React.ElementType> = { "in-person": MapPin, "telehealth": VideoCamera, "break": ClockCounterClockwise };
  const nowTime = "1:30 PM";

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div>
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Today's Schedule</h2>
          <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>
            <time dateTime="2025-04-17">Thursday, 17 April</time>
          </p>
        </div>
        <a
          href="#"
          className={`mona-semi text-xs flex items-center gap-1 transition-colors hover:underline ${focusRing} rounded`}
          style={{ color: "var(--meddle-primary)" }}
        >
          Full calendar <ArrowRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <ol aria-label="Today's appointments" className="flex flex-col py-2">
        {todayAppointments.map((appt, i) => {
          const isNow = appt.time === nowTime;
          const isBreak = appt.type === "break";
          const TypeIcon = typeIcon[appt.type] ?? CalendarBlank;

          if (isBreak) return (
            <li key={i} className="flex items-center gap-3 px-5 py-2.5" aria-label={`${appt.time} — ${appt.name}`}>
              <span className="mona-semi text-[10px] w-16 text-right shrink-0 tabular-nums" style={{ color: "var(--meddle-text-tertiary)" }}>{appt.time}</span>
              <div className="w-px h-5 mx-1" style={{ background: "var(--meddle-divider)" }} />
              <span className="mona-semi text-xs" style={{ color: "var(--meddle-text-tertiary)" }}>{appt.name}</span>
            </li>
          );

          return (
            <li key={i}>
              <a
                href="#"
                aria-label={`${appt.time} — ${appt.name}, ${appt.service}, ${typeLabel[appt.type]}, ${appt.status}${isNow ? " (now)" : ""}`}
                aria-current={isNow ? "true" : undefined}
                className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-xl transition-colors hover:bg-[var(--meddle-primary-transparent)] min-h-[52px] ${focusRing}`}
                style={{
                  background: isNow ? "var(--meddle-primary-transparent)" : "transparent",
                  border: isNow ? "1px solid var(--meddle-border)" : "1px solid transparent",
                }}
              >
                <span className="mona-semi text-[10px] w-16 text-right shrink-0 tabular-nums" style={{ color: isNow ? "var(--meddle-primary)" : "var(--meddle-text-tertiary)" }}>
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
                    <TypeIcon size={11} aria-hidden="true" style={{ color: "var(--meddle-primary)" }} />
                    <span className="mona-semi text-[9px]" style={{ color: "var(--meddle-primary)" }}>{typeLabel[appt.type]}</span>
                  </div>
                  <StatusPill label={appt.status === "confirmed" ? "Confirmed" : "Pending"} variant={appt.status === "confirmed" ? "success" : "warning"} />
                </div>
              </a>
            </li>
          );
        })}
      </ol>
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
          <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>
            24 total · 6 with appointments today
          </p>
        </div>
        <a href="#" className={`mona-semi text-xs flex items-center gap-1 hover:underline ${focusRing} rounded`} style={{ color: "var(--meddle-primary)" }}>
          All clients <ArrowRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <ul aria-label="Active client list">
        {activeClients.map((client, i) => (
          <li key={i} style={{ borderBottom: i < activeClients.length - 1 ? "1px solid var(--meddle-divider)" : "none" }}>
            <a
              href="#"
              aria-label={`${client.name}, ${client.age} — ${client.sessions} sessions, next appointment: ${client.next}`}
              className={`flex items-center gap-3 px-5 py-3 min-h-[56px] transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
            >
              <InitialsAvatar initials={client.initials} color={client.color as ColorVariant} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="mona-semi-md text-sm truncate" style={{ color: "var(--meddle-text-primary)" }}>{client.name}</p>
                  <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>{client.age}</span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`Session progress: ${client.progress}%`}
                  aria-valuenow={client.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="flex items-center gap-2 mt-1"
                >
                  <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "var(--meddle-divider)" }}>
                    <div className="h-full rounded-full" style={{ width: `${client.progress}%`, background: "var(--meddle-primary)" }} />
                  </div>
                  <span className="mona-semi text-[9px] shrink-0 tabular-nums" style={{ color: "var(--meddle-text-tertiary)" }}>
                    {client.sessions} sessions
                  </span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>Next</p>
                <p className="mona-semi-md text-xs tabular-nums" style={{ color: client.next === "Today" ? "var(--meddle-primary)" : "var(--meddle-text-secondary)" }}>
                  {client.next}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ─── Pending Referrals ────────────────────────────────────────────────────────

function PendingReferrals() {
  const [expanded, setExpanded] = useState<number | null>(0);
  const [actionState, setActionState] = useState<Record<number, "idle" | "loading" | "accepted" | "declined">>({});
  const [declineConfirm, setDeclineConfirm] = useState<number | null>(null);

  const handleAccept = (i: number) => {
    setActionState((s) => ({ ...s, [i]: "loading" }));
    setTimeout(() => setActionState((s) => ({ ...s, [i]: "accepted" })), 1200);
  };

  const handleDeclineConfirm = (i: number) => {
    setActionState((s) => ({ ...s, [i]: "loading" }));
    setDeclineConfirm(null);
    setTimeout(() => setActionState((s) => ({ ...s, [i]: "declined" })), 1000);
  };

  return (
    <Card className="flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-6 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="mona-display text-base" style={{ color: "var(--meddle-text-primary)" }}>Pending Referrals</h2>
          <span
            aria-label="3 new referrals"
            className="mona-semi-md text-[10px] px-2 py-0.5 rounded-full tabular-nums"
            style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
          >
            {pendingReferrals.length} new
          </span>
        </div>
        <a href="#" className={`mona-semi text-xs flex items-center gap-1 hover:underline ${focusRing} rounded`} style={{ color: "var(--meddle-primary)" }}>
          View all <ArrowRight size={12} aria-hidden="true" />
        </a>
      </div>

      <div className="h-px" style={{ background: "var(--meddle-divider)" }} />

      <ul aria-label="Pending referral list">
        {pendingReferrals.map((ref, i) => {
          const state = actionState[i] ?? "idle";
          const isExpanded = expanded === i;
          if (state === "accepted" || state === "declined") {
            return (
              <li key={i}>
                <div className="flex items-center gap-3 px-6 py-4" style={{ background: state === "accepted" ? "var(--meddle-success-subtle)" : "var(--meddle-error-subtle)" }}>
                  {state === "accepted"
                    ? <CheckCircle size={16} aria-hidden="true" style={{ color: "var(--meddle-success)" }} />
                    : <X size={16} aria-hidden="true" style={{ color: "var(--meddle-error)" }} />}
                  <span className="mona-semi text-sm" style={{ color: state === "accepted" ? "var(--meddle-success)" : "var(--meddle-error)" }}>
                    {state === "accepted" ? `${ref.name} accepted as a new client.` : `Referral for ${ref.name} declined.`}
                  </span>
                </div>
              </li>
            );
          }

          return (
            <li key={i} style={{ borderTop: i > 0 ? "1px solid var(--meddle-divider)" : "none" }}>
              {/* Summary row */}
              <button
                type="button"
                className={`w-full flex items-center gap-4 px-6 py-4 text-left min-h-[64px] transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
                style={{ background: isExpanded ? "var(--meddle-primary-transparent)" : "transparent" }}
                onClick={() => setExpanded(isExpanded ? null : i)}
                aria-expanded={isExpanded}
                aria-controls={`referral-detail-${i}`}
              >
                <InitialsAvatar initials={ref.initials} color={ref.urgency === "urgent" ? "error" : "info"} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="mona-semi-md text-sm" style={{ color: "var(--meddle-text-primary)" }}>{ref.name}</p>
                    <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>{ref.age}</span>
                    {ref.urgency === "urgent" && <StatusPill label="Urgent" variant="error" />}
                  </div>
                  <p className="mona-semi text-xs mt-0.5" style={{ color: "var(--meddle-text-secondary)" }}>
                    {ref.condition} · {ref.service}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-3">
                  <span className="mona-semi text-[10px] hidden sm:block" style={{ color: "var(--meddle-text-tertiary)" }}>{ref.received}</span>
                  <CaretDown
                    size={14}
                    aria-hidden="true"
                    style={{ color: "var(--meddle-text-secondary)", transform: isExpanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 200ms ease" }}
                  />
                </div>
              </button>

              {/* Expanded detail */}
              {isExpanded && (
                <div id={`referral-detail-${i}`} className="px-6 pb-5" style={{ background: "var(--meddle-primary-transparent)" }}>
                  <div
                    className="rounded-[var(--meddle-radius-card-inner)] p-4 mb-4"
                    style={{ background: "var(--meddle-surface-2)", border: "1px solid var(--meddle-border)" }}
                  >
                    <p className="mona-semi text-[10px] uppercase tracking-widest mb-2" style={{ color: "var(--meddle-text-tertiary)" }}>Referral Notes</p>
                    <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-source-serif)", color: "var(--meddle-text-secondary)", fontWeight: 300 }}>
                      {ref.notes}
                    </p>
                  </div>

                  {/* Confirm decline modal (inline) */}
                  {declineConfirm === i && (
                    <div
                      role="alertdialog"
                      aria-modal="true"
                      aria-labelledby={`decline-heading-${i}`}
                      className="rounded-[var(--meddle-radius-card-inner)] p-4 mb-3"
                      style={{ background: "var(--meddle-error-subtle)", border: "1px solid rgba(196,49,75,0.2)" }}
                    >
                      <p id={`decline-heading-${i}`} className="mona-semi-md text-sm mb-1" style={{ color: "var(--meddle-error)" }}>
                        Decline referral for {ref.name}?
                      </p>
                      <p className="mona-semi text-xs mb-3" style={{ color: "var(--meddle-text-secondary)" }}>
                        This cannot be undone. The referrer will be notified.
                      </p>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => setDeclineConfirm(null)}
                          className={`flex-1 h-9 rounded-[var(--meddle-radius-btn)] mona-semi text-sm transition-colors hover:bg-[var(--meddle-primary-muted)] ${focusRing}`}
                          style={{ border: "1px solid var(--meddle-border)", color: "var(--meddle-text-secondary)" }}
                        >
                          Cancel
                        </button>
                        <button type="button" onClick={() => handleDeclineConfirm(i)}
                          className={`flex-1 h-9 rounded-[var(--meddle-radius-btn)] mona-semi-md text-sm transition-colors ${focusRing}`}
                          style={{ background: "var(--meddle-error)", color: "var(--meddle-text-on-primary)" }}
                        >
                          Yes, decline
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 justify-end flex-wrap">
                    <button
                      type="button"
                      disabled={state === "loading"}
                      onClick={() => setDeclineConfirm(i)}
                      aria-label={`Decline referral for ${ref.name}`}
                      className={`flex items-center gap-2 px-4 h-10 rounded-[var(--meddle-radius-btn)] mona-semi text-sm transition-colors disabled:opacity-40 hover:brightness-95 ${focusRing}`}
                      style={{ background: "var(--meddle-error-subtle)", border: "1px solid rgba(196,49,75,0.2)", color: "var(--meddle-error)" }}
                    >
                      <X size={14} aria-hidden="true" /> Decline
                    </button>
                    <button
                      type="button"
                      disabled={state === "loading"}
                      aria-label={`Request more information for ${ref.name}`}
                      className={`flex items-center gap-2 px-4 h-10 rounded-[var(--meddle-radius-btn)] mona-semi text-sm transition-colors disabled:opacity-40 hover:bg-[var(--meddle-primary-subtle)] ${focusRing}`}
                      style={{ background: "var(--meddle-primary-muted)", border: "1px solid var(--meddle-border)", color: "var(--meddle-primary-active)" }}
                    >
                      Request info
                    </button>
                    <button
                      type="button"
                      disabled={state === "loading"}
                      onClick={() => handleAccept(i)}
                      aria-label={state === "loading" ? "Processing…" : `Accept ${ref.name} as a new client`}
                      aria-busy={state === "loading"}
                      className={`flex items-center gap-2 px-4 h-10 rounded-[var(--meddle-radius-btn)] mona-semi-md text-sm transition-all disabled:opacity-60 hover:bg-[var(--meddle-primary-active)] ${focusRing}`}
                      style={{ background: state === "loading" ? "var(--meddle-primary-active)" : "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
                    >
                      {state === "loading" ? (
                        <span className="flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Processing…
                        </span>
                      ) : (
                        <><Check size={14} aria-hidden="true" /> Accept client</>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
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
        <div className="flex items-center gap-4" aria-hidden="true">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1.5 rounded-full" style={{ background: "var(--meddle-primary)" }} />
            <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-secondary)" }}>Sessions</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-1.5 rounded-full" style={{ background: "var(--meddle-info)" }} />
            <span className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-secondary)" }}>Referrals</span>
          </span>
        </div>
      </div>

      {/* Accessible text summary */}
      <p className="sr-only">
        Sessions trended upward over 4 weeks: W1 18, W2 22, W3 19, W4 26. Referrals: W1 5, W2 8, W3 6, W4 9.
      </p>

      <ResponsiveContainer width="100%" height={140}>
        <AreaChart data={monthData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id="sess-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--meddle-primary)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--meddle-primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ref-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--meddle-info)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="var(--meddle-info)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--meddle-divider)" />
          <XAxis dataKey="week" tick={{ fontSize: 10, fill: "var(--meddle-text-tertiary)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "var(--meddle-text-tertiary)" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: "var(--meddle-surface-2)", border: "1px solid var(--meddle-border)", borderRadius: "12px", fontSize: 12 }}
            labelStyle={{ color: "var(--meddle-text-secondary)", fontWeight: 500 }}
          />
          <Area type="monotone" dataKey="sessions" stroke="var(--meddle-primary)" strokeWidth={2} fill="url(#sess-g)" dot={false} activeDot={{ r: 4 }} />
          <Area type="monotone" dataKey="referrals" stroke="var(--meddle-info)" strokeWidth={2} fill="url(#ref-g)" dot={false} activeDot={{ r: 4, strokeDasharray: "3 2" }} />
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
      <ol aria-label="Recent activity" className="flex flex-col py-2">
        {recentActivity.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={i}>
              <a
                href="#"
                className={`flex items-start gap-3 px-5 py-3 min-h-[52px] transition-colors hover:bg-[var(--meddle-primary-transparent)] ${focusRing}`}
              >
                <div aria-hidden="true" className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "var(--meddle-primary-muted)" }}>
                  <Icon size={14} style={{ color: "var(--meddle-primary)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="mona-semi text-xs leading-snug" style={{ color: "var(--meddle-text-primary)" }}>{item.text}</p>
                  <time className="mona-semi text-[10px] mt-0.5 block" style={{ color: "var(--meddle-text-tertiary)" }}>{item.time}</time>
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PractitionerDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--meddle-bg)" }}>

      {/* Mobile nav overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar — hidden on mobile unless nav open */}
      <div className={`lg:block ${mobileNavOpen ? "fixed inset-y-0 left-0 z-50" : "hidden"}`}>
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>

      {/* Desktop sidebar — always visible */}
      <div className="hidden lg:block">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>

      {/* Main */}
      <main id="main-content" className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm"
          style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
        >
          Skip to main content
        </a>

        <Topbar onMenuToggle={() => setMobileNavOpen(!mobileNavOpen)} />

        <div className="flex-1 overflow-y-auto">
          <div className="px-5 py-6 max-w-[1200px] mx-auto flex flex-col gap-5">

            {/* Welcome */}
            <header className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="mona-display text-xl sm:text-2xl leading-tight" style={{ color: "var(--meddle-text-primary)" }}>
                  Good morning, Dr. Kim
                </h1>
                <p className="mona-semi text-sm mt-1" style={{ color: "var(--meddle-text-secondary)" }}>
                  You have{" "}
                  <strong className="mona-semi-md" style={{ color: "var(--meddle-text-primary)" }}>5 appointments</strong>
                  {" "}today and{" "}
                  <strong className="mona-semi-md" style={{ color: "var(--meddle-primary)" }}>3 referrals</strong>
                  {" "}awaiting your response.
                </p>
              </div>
              <a
                href="#"
                className={`flex items-center gap-2 px-4 h-10 rounded-[var(--meddle-radius-btn)] mona-semi-md text-sm transition-colors hover:bg-[var(--meddle-primary-active)] ${focusRing}`}
                style={{ background: "var(--meddle-primary)", color: "var(--meddle-text-on-primary)" }}
              >
                <UserCirclePlus size={15} aria-hidden="true" />
                New referral
              </a>
            </header>

            {/* KPI row */}
            <section aria-label="Key performance indicators">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
              </div>
            </section>

            {/* Schedule + Clients */}
            <section aria-label="Schedule and client overview" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TodaySchedule />
              <ActiveClients />
            </section>

            {/* Pending referrals */}
            <section aria-label="Pending referrals">
              <PendingReferrals />
            </section>

            {/* Chart + Activity */}
            <section aria-label="Analytics and activity" className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 pb-6">
              <SessionsChart />
              <ActivityFeed />
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
