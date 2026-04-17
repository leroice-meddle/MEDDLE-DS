"use client";

import { useState } from "react";
import {
  House,
  User,
  Bell,
  Stethoscope,
  CalendarBlank,
  MapPin,
  Gear,
  Question,
  SignOut,
  ArrowLineLeft,
  CaretLeft,
  PencilSimple,
  Trash,
  Plus,
  X,
} from "@phosphor-icons/react";

// ─── Logo ────────────────────────────────────────────────────────────────────
const Logo = () => (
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

// ─── Sidebar ─────────────────────────────────────────────────────────────────
type NavItem = { icon: React.ElementType; label: string; active?: boolean };

function NavLink({ icon: Icon, label, active }: NavItem) {
  return (
    <button
      className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-colors ${
        active ? "bg-[var(--meddle-primary-transparent)]" : "hover:bg-[var(--meddle-primary-transparent)]"
      }`}
    >
      <Icon size={16} weight={active ? "bold" : "regular"} className="text-[var(--meddle-text-primary)] shrink-0" />
      <span className={`text-sm text-[var(--meddle-text-primary)] ${active ? "mona-semi-md" : "mona-semi"}`}>
        {label}
      </span>
    </button>
  );
}

function NavSection({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <p className="mona-semi text-[10px] text-[var(--meddle-text-primary)] uppercase tracking-[0.4px] py-1 px-1">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="w-[240px] shrink-0 flex flex-col bg-[var(--meddle-surface)] backdrop-blur-md rounded-[var(--meddle-radius-sidebar)] m-3 sticky top-3 h-[calc(100vh-24px)] overflow-hidden">
      {/* Logo */}
      <div className="flex items-center justify-center py-8 shrink-0">
        <Logo />
      </div>

      {/* Back to Home */}
      <div className="px-4 shrink-0">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left bg-[var(--meddle-primary-transparent)]">
          <span className="flex items-center gap-1">
            <CaretLeft size={16} className="text-[var(--meddle-text-primary)]" />
            <House size={16} className="text-[var(--meddle-text-primary)]" />
          </span>
          <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Home</span>
        </button>
      </div>

      {/* Nav top */}
      <nav className="flex flex-col gap-8 px-4 py-8 flex-1 overflow-y-auto">
        <NavSection label="General">
          <NavLink icon={User} label="Profile" />
          <NavLink icon={Bell} label="Notifications" />
        </NavSection>
        <NavSection label="Patient Matching">
          <NavLink icon={Stethoscope} label="Scope of practice" active />
          <NavLink icon={CalendarBlank} label="Service Locations" />
          <NavLink icon={MapPin} label="Schedule" />
        </NavSection>
      </nav>

      {/* Nav bottom */}
      <div className="px-4 pb-8 flex flex-col gap-2 shrink-0">
        <NavLink icon={Gear} label="Practice Settings" />
        <NavLink icon={Question} label="Help & Support" />
        <NavLink icon={SignOut} label="Logout" />
        <div className="mt-2 border-t border-[var(--meddle-divider)] pt-2">
          <NavLink icon={ArrowLineLeft} label="Collapse" />
        </div>
      </div>
    </aside>
  );
}

// ─── Toggle ──────────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-[20px] w-[36px] shrink-0 items-center rounded-full transition-colors ${
        checked ? "bg-[var(--meddle-primary)]" : "bg-[#d0d0ce]"
      }`}
    >
      <span
        className={`inline-block h-[16px] w-[16px] rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-[17px]" : "translate-x-[2px]"
        }`}
      />
    </button>
  );
}

// ─── Skill Pill ──────────────────────────────────────────────────────────────
function SkillPill({ label, onRemove }: { label: string; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 mona-semi text-[10px] text-[var(--meddle-text-primary)] bg-[#f9f8f5] border border-[0.2px] border-[var(--meddle-border)] px-2.5 py-1.5 rounded-full whitespace-nowrap">
      {label}
      {onRemove && (
        <button onClick={onRemove} className="text-[var(--meddle-text-secondary)] hover:text-[var(--meddle-text-primary)] transition-colors">
          <X size={10} weight="bold" />
        </button>
      )}
    </span>
  );
}

// ─── Add Skills Button ────────────────────────────────────────────────────────
function AddSkillsBtn({ size = "sm" }: { size?: "sm" | "xs" }) {
  return (
    <button
      className={`inline-flex items-center gap-1 mona-semi-md bg-[#e8f4f5] text-[var(--meddle-primary-active)] rounded-[8px] hover:bg-[var(--meddle-primary-muted)] transition-colors ${
        size === "xs" ? "text-[11px] px-3 h-[28px]" : "text-xs px-3 h-[30px]"
      }`}
    >
      Add Skills
      <Plus size={12} weight="bold" />
    </button>
  );
}

// ─── Range Slider ─────────────────────────────────────────────────────────────
function AgeRangeSlider() {
  const [min, setMin] = useState(10);
  const [max, setMax] = useState(60);
  const total = 120;

  const leftPct = (min / total) * 100;
  const widthPct = ((max - min) / total) * 100;

  return (
    <div className="flex flex-col gap-2 w-full max-w-[320px]">
      <div className="relative h-4 flex items-center">
        {/* Track */}
        <div className="absolute inset-0 rounded-full bg-[#edeae4] h-4" />
        {/* Active range */}
        <div
          className="absolute h-4 rounded-full bg-[var(--meddle-primary)]"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        />
        {/* Min thumb */}
        <input
          type="range"
          min={0}
          max={total}
          value={min}
          onChange={(e) => setMin(Math.min(Number(e.target.value), max - 1))}
          className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[var(--meddle-primary)] [&::-webkit-slider-thumb]:shadow-sm"
        />
        {/* Max thumb */}
        <input
          type="range"
          min={0}
          max={total}
          value={max}
          onChange={(e) => setMax(Math.max(Number(e.target.value), min + 1))}
          className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[var(--meddle-primary)] [&::-webkit-slider-thumb]:shadow-sm"
        />
      </div>
      <div className="flex justify-between mona-semi text-[11px] text-[var(--meddle-text-secondary)]">
        <span>0</span>
        <span className="mona-semi-md text-[var(--meddle-primary)]">{min} – {max}</span>
        <span>120</span>
      </div>
    </div>
  );
}

// ─── Preference Row ────────────────────────────────────────────────────────────
function PreferenceRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-start gap-2">
        <div className="mt-0.5 w-4 h-4 rounded border border-[var(--meddle-border)] shrink-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-sm bg-[var(--meddle-divider)]" />
        </div>
        <div className="flex flex-col gap-1">
          <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">{label}</span>
          <span className="mona-semi text-[11px] text-[var(--meddle-text-secondary)]">{description}</span>
        </div>
      </div>
      <Toggle checked={checked} onChange={onToggle} />
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function SettingsCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[var(--meddle-surface)] backdrop-blur-md border border-[var(--meddle-border)] rounded-[var(--meddle-radius-card)] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] flex flex-col gap-4 ${className}`}>
      {children}
    </div>
  );
}

function InnerCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[var(--meddle-surface)] border border-[var(--meddle-border)] rounded-[var(--meddle-radius-card-inner)] px-6 pt-6 pb-8 shadow-[0_1px_4px_rgba(0,0,0,0.04)] ${className}`}>
      {children}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const initialSpecialties = [
  {
    id: 1,
    name: "Physiotherapy",
    description: "Physiotherapist Description",
    skills: ["Rehabilitation", "Mental Health Counseling", "Geriatric Care", "Pediatric Care", "Men's Health", "Occupational Therapy"],
  },
  {
    id: 2,
    name: "Occupational Therapy",
    description: "No skills added yet",
    skills: [] as string[],
  },
];

export default function ScopeOfPractice() {
  const [specialties, setSpecialties] = useState(initialSpecialties);
  const [preferences, setPreferences] = useState({
    atHome: true,
    inPractice: true,
    telehealth: true,
  });

  function removeSkill(specialtyId: number, skill: string) {
    setSpecialties((prev) =>
      prev.map((s) =>
        s.id === specialtyId ? { ...s, skills: s.skills.filter((sk) => sk !== skill) } : s
      )
    );
  }

  function togglePref(key: keyof typeof preferences) {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="flex h-screen bg-[var(--meddle-bg)] overflow-hidden">
      <Sidebar />

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[840px] mx-auto px-[54px]">

          {/* Page Header */}
          <div className="pt-16 pb-8 px-5">
            <h1 className="mona-display text-2xl text-[var(--meddle-text-primary)]">Scope of Practice</h1>
            <p className="mona-semi text-sm text-[var(--meddle-text-secondary)] mt-1">
              Manage your specialities and skills
            </p>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 pb-16">

            {/* ── Specialties & Skills ── */}
            <SettingsCard>
              {/* Card header */}
              <div className="flex items-center justify-between h-11 px-4">
                <h2 className="mona-display text-base text-[var(--meddle-text-primary)]">
                  Specialties &amp; Skills
                </h2>
                <button className="flex items-center gap-2 bg-[var(--meddle-primary)] mona-semi-md text-sm text-[var(--meddle-text-on-primary)] px-4 h-10 rounded-[var(--meddle-radius-btn)] hover:bg-[var(--meddle-primary-active)] transition-colors">
                  Add Speciality
                  <Plus size={16} weight="bold" />
                </button>
              </div>

              {/* Specialty rows */}
              {specialties.map((specialty, idx) => (
                <InnerCard key={specialty.id}>
                  {/* Row header */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">{specialty.name}</span>
                      <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">
                        {specialty.skills.length === 0 ? "No skills added yet" : specialty.description}
                      </span>
                    </div>
                    <div className="flex items-center gap-6">
                      {specialty.skills.length > 0 && (
                        <div className="flex items-center gap-6">
                          <button className="text-[var(--meddle-text-secondary)] hover:text-[var(--meddle-text-primary)] transition-colors">
                            <PencilSimple size={16} />
                          </button>
                          <button className="text-[var(--meddle-text-secondary)] hover:text-red-500 transition-colors">
                            <Trash size={16} />
                          </button>
                        </div>
                      )}
                      <AddSkillsBtn />
                    </div>
                  </div>

                  {/* Skills */}
                  {specialty.skills.length > 0 && (
                    <>
                      <div className="h-px bg-[var(--meddle-divider)] my-3" />
                      <div className="flex flex-wrap gap-2 py-3">
                        {specialty.skills.map((skill) => (
                          <SkillPill
                            key={skill}
                            label={skill}
                            onRemove={() => removeSkill(specialty.id, skill)}
                          />
                        ))}
                        <AddSkillsBtn size="xs" />
                      </div>
                    </>
                  )}
                </InnerCard>
              ))}

              {/* Tip */}
              <div className="bg-[var(--meddle-primary-transparent)] rounded-[var(--meddle-radius-btn-xl)] px-3 py-3">
                <p className="mona-semi text-[11px] text-[var(--meddle-text-secondary)]">
                  <span className="mona-semi-md">Tip: </span>
                  You can add multiple specialities and skills for each. The skills you add will help patients find you based on their needs.
                </p>
              </div>
            </SettingsCard>

            {/* ── Appointment Matching Preferences ── */}
            <SettingsCard>
              <div className="flex items-center h-11 px-4">
                <h2 className="mona-display text-base text-[var(--meddle-text-primary)]">
                  Appointment Matching Preferences
                </h2>
              </div>
              <InnerCard className="flex flex-col divide-y divide-[var(--meddle-divider)] py-0 pb-4 pt-2">
                <PreferenceRow
                  label="At Home"
                  description="Visit patients in their home"
                  checked={preferences.atHome}
                  onToggle={() => togglePref("atHome")}
                />
                <PreferenceRow
                  label="In Practice"
                  description="Appointments at your clinic or office"
                  checked={preferences.inPractice}
                  onToggle={() => togglePref("inPractice")}
                />
                <PreferenceRow
                  label="Telehealth"
                  description="Video and Phone consultations"
                  checked={preferences.telehealth}
                  onToggle={() => togglePref("telehealth")}
                />
              </InnerCard>
            </SettingsCard>

            {/* ── Demographics ── */}
            <SettingsCard>
              <div className="flex items-center h-11 px-4">
                <h2 className="mona-display text-base text-[var(--meddle-text-primary)]">Demographics</h2>
              </div>
              <InnerCard>
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 w-4 h-4 rounded border border-[var(--meddle-border)] shrink-0 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-sm bg-[var(--meddle-divider)]" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Accepted Age Range</span>
                      <span className="mona-semi text-[11px] text-[var(--meddle-text-secondary)]">Set the age range for patients</span>
                    </div>
                  </div>
                  <AgeRangeSlider />
                </div>
              </InnerCard>
            </SettingsCard>

          </div>
        </div>
      </main>
    </div>
  );
}
