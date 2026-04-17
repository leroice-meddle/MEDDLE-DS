"use client";

import { useState } from "react";
import {
  Users,
  CalendarBlank,
  UsersThree,
  Gear,
  MagnifyingGlass,
  CaretDown,
  ClockCounterClockwise,
  ArrowRight,
} from "@phosphor-icons/react";

const logo = (
  <svg width="72" height="40" viewBox="0 0 73 41" fill="none">
    <path
      d="M6 34C6 34 14 8 20 8C26 8 26 34 32 34C38 34 38 8 44 8C50 8 50 34 56 34C62 34 67 20 67 20"
      stroke="#168f9c"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const navItems = [
  { icon: Users, label: "Patients" },
  { icon: CalendarBlank, label: "Appointments", active: true },
  { icon: UsersThree, label: "Team" },
  { icon: Gear, label: "Settings" },
];

const tabs = ["Members", "Triage", "Analytics"];

type StatusVariant = "neutral" | "warning" | "info" | "success";

interface Pill {
  label: string;
  variant: StatusVariant;
}

interface TriageCase {
  initials: string;
  name: string;
  gender: string;
  age: string;
  pills: Pill[];
  date: string;
  days: string;
  expanded?: boolean;
  condition?: string;
  symptoms?: string;
  requirements?: string;
}

const cases: TriageCase[] = [
  {
    initials: "TW",
    name: "Taylor Woods",
    gender: "Male",
    age: "5 YO",
    pills: [
      { label: "Occupational Therapy", variant: "neutral" },
      { label: "Escalated", variant: "warning" },
    ],
    date: "28 Jan",
    days: "44 Days",
  },
  {
    initials: "SR",
    name: "Sofia Reyes",
    gender: "Female",
    age: "8 YO",
    pills: [
      { label: "Speech Therapy", variant: "neutral" },
      { label: "In Review", variant: "info" },
    ],
    date: "14 Feb",
    days: "22 Days",
    expanded: true,
    condition: "ASD Level 3",
    symptoms: "Occupational Therapy, daily activities, functional support",
    requirements: "Functional Capacity assessment, speech and psychology",
  },
  {
    initials: "MK",
    name: "Marcus Kim",
    gender: "Male",
    age: "11 YO",
    pills: [
      { label: "Psychology", variant: "neutral" },
      { label: "Escalated", variant: "warning" },
    ],
    date: "3 Mar",
    days: "11 Days",
  },
  {
    initials: "AL",
    name: "Aria Lowe",
    gender: "Female",
    age: "6 YO",
    pills: [
      { label: "Physiotherapy", variant: "neutral" },
      { label: "New", variant: "success" },
    ],
    date: "9 Mar",
    days: "5 Days",
  },
];

const pillStyles: Record<StatusVariant, string> = {
  neutral: "bg-[var(--meddle-primary-muted)] border border-[var(--meddle-border)] text-[var(--meddle-text-secondary)]",
  warning: "bg-[var(--meddle-warning-subtle)] border border-[rgba(196,122,26,0.2)] text-[var(--meddle-warning)]",
  info: "bg-[var(--meddle-info-subtle)] border border-[rgba(44,130,197,0.2)] text-[var(--meddle-info)]",
  success: "bg-[#edf7f1] border border-[rgba(34,139,72,0.2)] text-[#228b48]",
};

function StatusPill({ label, variant }: Pill) {
  return (
    <span className={`mona-semi text-[10px] px-2.5 py-1.5 rounded-full whitespace-nowrap ${pillStyles[variant]}`}>
      {label}
    </span>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="w-11 h-11 rounded-xl bg-[var(--meddle-info-subtle)] flex items-center justify-center shrink-0">
      <span className="mona-display text-xs text-[var(--meddle-info)]">{initials}</span>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("Triage");

  return (
    <div className="flex h-screen bg-[var(--meddle-bg)] overflow-hidden">

      {/* Sidebar */}
      <aside className="w-[240px] shrink-0 flex flex-col gap-2 bg-[var(--meddle-surface)] backdrop-blur-md rounded-[var(--meddle-radius-sidebar)] m-3 sticky top-3 h-[calc(100vh-24px)]">
        {/* Logo */}
        <div className="flex items-center justify-center py-8">
          {logo}
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-2 px-4 py-8 flex-1">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className={`flex items-center gap-3 px-4 py-3 rounded-[var(--meddle-radius-sm)] w-full text-left transition-colors ${
                active
                  ? "bg-[var(--meddle-primary-transparent)]"
                  : "hover:bg-[var(--meddle-primary-transparent)]"
              }`}
            >
              <Icon
                size={16}
                weight={active ? "bold" : "regular"}
                className="text-[var(--meddle-text-primary)] shrink-0"
              />
              <span
                className={`text-sm text-[var(--meddle-text-primary)] ${
                  active ? "mona-semi-md" : "mona-semi"
                }`}
              >
                {label}
              </span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto px-[54px]">
        <div className="max-w-[840px] mx-auto">

          {/* Page header */}
          <div className="pt-16 pb-6 flex flex-col gap-4">
            <div className="px-5">
              <h1 className="mona-display text-2xl text-[var(--meddle-text-primary)]">
                Team Dashboard
              </h1>
              <p className="mona-semi text-sm text-[var(--meddle-text-secondary)] mt-1">
                Manage your team's triage, performance, and patient matches
              </p>
            </div>

            {/* Segmented control */}
            <div className="flex items-center gap-1 bg-[var(--meddle-surface)] backdrop-blur-md border border-[var(--meddle-divider)] rounded-full p-1 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 rounded-full text-sm text-[var(--meddle-text-primary)] transition-all ${
                    activeTab === tab
                      ? "bg-[var(--meddle-primary-transparent)] backdrop-blur-md mona-semi-md"
                      : "mona-semi"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Triage section */}
          <div className="flex flex-col gap-5 pb-16">

            {/* Section header */}
            <div className="px-5 flex flex-col gap-1">
              <h2 className="mona-display text-lg text-[var(--meddle-text-primary)]">
                Triage Cases
              </h2>
              <p className="mona-semi text-sm text-[var(--meddle-text-secondary)]">
                Manage and review patient triage cases assigned to your team
              </p>
            </div>

            {/* Search + filters */}
            <div className="bg-[var(--meddle-surface)] backdrop-blur-md border border-[var(--meddle-divider)] rounded-[var(--meddle-radius-card)] p-4 shadow-[0_1px_4px_rgba(0,0,0,0.04)] flex gap-4 items-center">
              <div className="flex-1 bg-[var(--meddle-primary-transparent)] rounded-[var(--meddle-radius-btn-xl)] px-4 py-4 flex items-center gap-2">
                <MagnifyingGlass size={16} className="text-[var(--meddle-text-secondary)] shrink-0" />
                <span className="mona-semi text-sm text-[var(--meddle-text-secondary)]">
                  Search by patient name or match ID
                </span>
              </div>
              <div className="flex gap-2">
                <button className="bg-[var(--meddle-primary-transparent)] rounded-[var(--meddle-radius-btn-xl)] px-4 py-4 flex items-center gap-3">
                  <span className="mona-semi text-sm text-[var(--meddle-text-primary)]">Created (Latest)</span>
                  <CaretDown size={16} className="text-[var(--meddle-text-primary)]" />
                </button>
                <button className="bg-[var(--meddle-primary-transparent)] rounded-[var(--meddle-radius-btn-xl)] px-4 py-4 flex items-center gap-3">
                  <span className="mona-semi text-sm text-[var(--meddle-text-primary)]">Select Status (5)</span>
                  <CaretDown size={16} className="text-[var(--meddle-text-primary)]" />
                </button>
              </div>
            </div>

            {/* Case list */}
            <div className="flex flex-col gap-2">
              {cases.map((c, i) =>
                c.expanded ? (
                  // Expanded card
                  <div
                    key={i}
                    className="bg-[var(--meddle-surface)] backdrop-blur-md rounded-[var(--meddle-radius-card)] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] flex flex-col gap-4"
                  >
                    {/* Header row */}
                    <div className="flex items-center gap-3 h-11">
                      <Avatar initials={c.initials} />
                      <div className="flex flex-col gap-2 flex-1">
                        <span className="mona-display text-base text-[var(--meddle-text-primary)]">{c.name}</span>
                        <span className="mona-semi-md text-[10px] text-[var(--meddle-text-secondary)]">
                          {c.gender} {c.age}
                        </span>
                      </div>
                    </div>

                    {/* Detail card */}
                    <div className="bg-[var(--meddle-surface)] border border-[var(--meddle-divider)] rounded-[var(--meddle-radius-card-inner)] px-6 pt-6 pb-8 flex flex-col gap-6 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                      {/* Detail header */}
                      <div className="flex items-center justify-between">
                        <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Request Details</span>
                        <div className="flex items-center gap-4">
                          <div className="flex gap-2">
                            {c.pills.map((p) => (
                              <StatusPill key={p.label} {...p} />
                            ))}
                          </div>
                          <span className="mona-semi-md text-[10px] text-[var(--meddle-text-secondary)] whitespace-nowrap">
                            {c.date} &nbsp;•&nbsp; {c.days}
                          </span>
                        </div>
                      </div>

                      <div className="h-px bg-[var(--meddle-divider)]" />

                      {/* Details list */}
                      <div className="flex flex-col gap-4 text-sm text-[var(--meddle-text-primary)]">
                        {[
                          { label: "Condition", value: c.condition },
                          { label: "Symptoms", value: c.symptoms },
                          { label: "Special Requirements", value: c.requirements },
                        ].map(({ label, value }) => (
                          <div key={label} className="flex flex-col gap-1">
                            <span
                              className="font-medium tracking-[-0.02em]"
                              style={{ fontFamily: "var(--font-source-serif), serif" }}
                            >
                              {label}
                            </span>
                            <span
                              className="font-light"
                              style={{ fontFamily: "var(--font-source-serif), serif" }}
                            >
                              {value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <button className="border border-[var(--meddle-divider)] rounded-[var(--meddle-radius-md)] px-2 py-2 flex items-center justify-center hover:bg-[var(--meddle-primary-transparent)] transition-colors">
                          <ClockCounterClockwise size={24} className="text-[var(--meddle-text-secondary)]" />
                        </button>
                        <button className="border border-[var(--meddle-divider)] rounded-[var(--meddle-radius-md)] px-2 py-2 flex items-center justify-center hover:bg-[var(--meddle-primary-transparent)] transition-colors">
                          <UsersThree size={24} className="text-[var(--meddle-text-secondary)]" />
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <button className="bg-[var(--meddle-primary-muted)] mona-semi text-sm text-[var(--meddle-primary-active)] px-4 h-10 rounded-[var(--meddle-radius-btn)] hover:bg-[var(--meddle-primary-transparent)] transition-colors">
                          Assign manually
                        </button>
                        <button className="bg-[var(--meddle-primary-muted)] mona-semi text-sm text-[var(--meddle-primary-active)] px-4 h-10 rounded-[var(--meddle-radius-btn)] hover:bg-[var(--meddle-primary-transparent)] transition-colors">
                          Mark closed or lost
                        </button>
                        <button className="bg-[var(--meddle-primary)] mona-semi-md text-sm text-[var(--meddle-text-on-primary)] px-4 h-10 rounded-[var(--meddle-radius-btn)] flex items-center gap-2 hover:bg-[var(--meddle-primary-active)] transition-colors">
                          Details
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Collapsed row
                  <div
                    key={i}
                    className="flex items-center gap-2 pl-2 pr-6 py-2 rounded-[var(--meddle-radius-card-inner)] hover:bg-[var(--meddle-primary-transparent)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 h-11 flex-1">
                      <Avatar initials={c.initials} />
                      <div className="flex flex-col gap-1.5">
                        <span className="mona-display text-sm text-[var(--meddle-text-primary)]">{c.name}</span>
                        <span className="mona-semi-md text-[10px] text-[var(--meddle-text-secondary)]">
                          {c.gender} {c.age}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        {c.pills.map((p) => (
                          <StatusPill key={p.label} {...p} />
                        ))}
                      </div>
                      <span className="mona-semi-md text-[10px] text-[var(--meddle-text-secondary)] whitespace-nowrap">
                        {c.date} &nbsp;•&nbsp; {c.days}
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
