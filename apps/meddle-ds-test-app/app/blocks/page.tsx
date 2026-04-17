"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
} from "recharts";
import {
  DeviceMobile, X, TrendUp, Bell, ShieldCheck,
  Target, Wallet, FileText, Files, Lifebuoy, ChatCircle, Pulse,
  SlidersHorizontal,
} from "@phosphor-icons/react";

// ─── Theme Config Panel ───────────────────────────────────────────────────────
const themeRows = [
  { label: "Menu",     value: null,      preview: <span className="text-[var(--meddle-text-secondary)] text-xs">☰</span> },
  { label: "Style",    value: "Nova",    preview: <span className="w-4 h-4 rounded border border-[var(--meddle-border)] flex items-center justify-center"><span className="w-2 h-2 rounded-sm bg-[var(--meddle-text-secondary)]" /></span> },
  { label: "Base Color", value: "Neutral", preview: <span className="w-3 h-3 rounded-full bg-[#e0dcd4] border border-[var(--meddle-border)]" /> },
  { label: "Theme",    value: "Neutral", preview: <span className="w-3 h-3 rounded-full bg-[#c5bfb8] border border-[var(--meddle-border)]" /> },
  { label: "Chart Color", value: "Neutral", preview: <span className="w-3 h-3 rounded-full bg-[#a89f97] border border-[var(--meddle-border)]" /> },
  { label: "Heading",  value: "Inter",   preview: <span className="mona-display text-base text-[var(--meddle-text-primary)]">Aa</span> },
  { label: "Font",     value: "Inter",   preview: <span className="mona-semi text-base text-[var(--meddle-text-primary)]">Aa</span> },
  { label: "Icon Library", value: "Lucide", preview: <SlidersHorizontal size={14} className="text-[var(--meddle-text-secondary)]" /> },
];

function ThemeConfigPanel() {
  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden">
      {themeRows.map((row, i) => (
        <div key={row.label}>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="mona-semi text-sm text-[var(--meddle-text-primary)]">{row.label}</span>
            <div className="flex items-center gap-2">
              {row.value && <span className="mona-semi text-sm text-[var(--meddle-text-secondary)]">{row.value}</span>}
              {row.preview}
            </div>
          </div>
          {i < themeRows.length - 1 && <div className="h-px bg-[var(--meddle-divider)]" />}
        </div>
      ))}
    </div>
  );
}

// ─── QR Connect Card ──────────────────────────────────────────────────────────
function QrConnectCard() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-6 flex items-center justify-center text-[var(--meddle-text-secondary)]">
      <button onClick={() => setDismissed(false)} className="mona-semi text-sm hover:text-[var(--meddle-text-primary)] transition-colors">
        + Reconnect mobile device
      </button>
    </div>
  );

  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-6 flex flex-col items-center gap-5 text-center relative">
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[var(--meddle-primary-transparent)] flex items-center justify-center hover:bg-[var(--meddle-primary-muted)] transition-colors"
      >
        <X size={12} className="text-[var(--meddle-text-secondary)]" />
      </button>

      {/* QR code placeholder */}
      <div className="w-32 h-32 rounded-2xl bg-[var(--meddle-primary-transparent)] border border-[var(--meddle-border)] flex items-center justify-center">
        <div className="grid grid-cols-5 gap-0.5 p-2">
          {Array.from({ length: 25 }).map((_, i) => (
            <div key={i} className={`w-3.5 h-3.5 rounded-[2px] ${
              [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,7,12,17].includes(i)
                ? "bg-[var(--meddle-text-primary)]" : "bg-transparent"
            }`} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mona-display text-base text-[var(--meddle-text-primary)] mb-1">
          Scan to connect your mobile device
        </h3>
        <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] max-w-[220px]">
          Open the Ledger mobile app and scan this code to link your device.
        </p>
      </div>

      <Button variant="outline" className="w-full max-w-[240px]">
        <DeviceMobile size={14} />Got it
      </Button>
    </div>
  );
}

// ─── Dividend Portfolio Card ──────────────────────────────────────────────────
const holdings = [
  { ticker: "Vanguard VIG", shares: "450 Shares", bars: [3,4,3,5,4,5], value: "$1,842.10" },
  { ticker: "S&P 500 VOO",  shares: "112 Shares", bars: [2,3,4,3,4,4], value: "$928.40"  },
  { ticker: "Apple AAPL",   shares: "85 Shares",  bars: [2,2,3,3,3,4], value: "$340.00"  },
  { ticker: "Berkshire BRK",shares: "12 Shares",  bars: [3,4,4,5,4,5], value: "$214.80"  },
];

function MiniBarChart({ bars }: { bars: number[] }) {
  const max = 5;
  return (
    <div className="flex items-end gap-0.5 h-6">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-2 rounded-t-[2px] bg-[var(--meddle-primary)]"
          style={{ height: `${(h / max) * 100}%`, opacity: 0.4 + (h / max) * 0.6 }}
        />
      ))}
    </div>
  );
}

function DividendCard() {
  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="flex items-start justify-between px-5 pt-5 pb-4">
        <div>
          <h3 className="mona-display text-base text-[var(--meddle-text-primary)]">Q2 Dividend Income</h3>
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] mt-0.5">
            Quarterly dividend payouts across your portfolio holdings.
          </p>
        </div>
        <button className="w-6 h-6 rounded-full bg-[var(--meddle-primary-transparent)] flex items-center justify-center hover:bg-[var(--meddle-primary-muted)] transition-colors">
          <X size={11} className="text-[var(--meddle-text-secondary)]" />
        </button>
      </div>

      <div className="flex flex-col">
        {holdings.map((h, i) => (
          <div key={h.ticker}>
            <div className="flex items-center justify-between px-5 py-3">
              <div className="flex flex-col gap-0.5 min-w-[120px]">
                <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">{h.ticker}</span>
                <span className="mona-semi text-[10px] text-[var(--meddle-text-secondary)]">{h.shares}</span>
              </div>
              <MiniBarChart bars={h.bars} />
              <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)] text-right min-w-[80px]">
                {h.value}
              </span>
            </div>
            {i < holdings.length - 1 && <div className="h-px bg-[var(--meddle-divider)] mx-5" />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Preferences Card ────────────────────────────────────────────────────────
function PreferencesCard() {
  const [publicStats, setPublicStats] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);

  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-5 flex flex-col gap-5">

      {/* Currency */}
      <div className="flex flex-col gap-1.5">
        <Label className="mona-semi text-sm text-[var(--meddle-text-primary)]">Default Currency</Label>
        <Select defaultValue="usd">
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="usd">USD — United States Dollar</SelectItem>
            <SelectItem value="eur">EUR — Euro</SelectItem>
            <SelectItem value="gbp">GBP — British Pound</SelectItem>
            <SelectItem value="aud">AUD — Australian Dollar</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Public Statistics */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Public Statistics</p>
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] mt-0.5">
            Allow others to see your total stream count and listening activity
          </p>
        </div>
        <Switch checked={publicStats} onCheckedChange={setPublicStats} />
      </div>

      <Separator />

      {/* Email Notifications */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Email Notifications</p>
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] mt-0.5">
            Monthly royalty reports and distribution updates
          </p>
        </div>
        <Switch checked={emailNotifs} onCheckedChange={setEmailNotifs} />
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm">Reset</Button>
        <Button size="sm">Save Preferences</Button>
      </div>
    </div>
  );
}

// ─── Navigation Menu ──────────────────────────────────────────────────────────
const navSections = [
  {
    items: [
      { icon: TrendUp,    label: "Investments" },
      { icon: Bell,       label: "Notifications" },
      { icon: ShieldCheck,label: "Security" },
    ]
  },
  {
    heading: "Planning",
    items: [
      { icon: Target,     label: "Goals" },
      { icon: Wallet,     label: "Budget" },
      { icon: FileText,   label: "Reports" },
      { icon: Files,      label: "Documents" },
    ]
  },
  {
    heading: "Support",
    items: [
      { icon: Lifebuoy,   label: "Help Center" },
      { icon: ChatCircle, label: "Contact Us" },
      { icon: Pulse,      label: "Status" },
    ]
  },
];

function NavMenuBlock() {
  const [active, setActive] = useState("Investments");
  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-3 flex flex-col gap-1">
      {navSections.map((section, si) => (
        <div key={si}>
          {section.heading && (
            <p className="mona-semi text-[10px] text-[var(--meddle-text-secondary)] uppercase tracking-widest px-3 pt-3 pb-1">
              {section.heading}
            </p>
          )}
          {section.items.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-left transition-colors ${
                active === label
                  ? "bg-[var(--meddle-primary-transparent)] mona-semi-md"
                  : "hover:bg-[var(--meddle-primary-transparent)] mona-semi"
              }`}
            >
              <Icon size={15} className={active === label ? "text-[var(--meddle-primary)]" : "text-[var(--meddle-text-secondary)]"} />
              <span className="text-sm text-[var(--meddle-text-primary)]">{label}</span>
            </button>
          ))}
          {si < navSections.length - 1 && <div className="h-px bg-[var(--meddle-divider)] mx-3 mt-2" />}
        </div>
      ))}
    </div>
  );
}

// ─── Radial / Donut Chart ─────────────────────────────────────────────────────
const donutData = [
  { name: "Used",      value: 80, color: "#168f9c" },
  { name: "Remaining", value: 20, color: "#e3e8e8" },
];

function RadialChart() {
  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] p-5 flex flex-col items-center justify-center gap-2">
      <div className="relative w-48 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={76}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              strokeWidth={0}
            >
              {donutData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="mona-display text-2xl text-[var(--meddle-text-primary)]">$24,000</span>
          <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">80% of $30,000</span>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-1">
        <span className="flex items-center gap-1.5 mona-semi text-xs text-[var(--meddle-text-secondary)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--meddle-primary)]" />Spent
        </span>
        <span className="flex items-center gap-1.5 mona-semi text-xs text-[var(--meddle-text-secondary)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e3e8e8]" />Remaining
        </span>
      </div>
    </div>
  );
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "How secure is my financial data with Ledger?",
    a: "We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens. We are a SEC registered investment advisor.",
  },
  {
    q: "How do I connect my bank or investment accounts?",
    a: "Use the 'Add Account' flow to securely link your institution via Plaid. We support over 12,000 financial institutions worldwide.",
  },
  {
    q: "Can I export my data for tax purposes?",
    a: "Yes — export your transaction history, dividend reports, and capital gains summaries as CSV or PDF from the Reports section.",
  },
];

function FaqBlock() {
  return (
    <div className="bg-\[var(--meddle-glass-bg)\] backdrop-blur-xl border border-\[var(--meddle-glass-border)\] rounded-[var(--meddle-radius-card)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
      {/* Tabs */}
      <Tabs defaultValue="general" className="flex flex-col flex-1">
        <div className="px-4 pt-4">
          <TabsList className="w-full">
            <TabsTrigger value="general" className="flex-1">General</TabsTrigger>
            <TabsTrigger value="billing" className="flex-1">Billing</TabsTrigger>
            <TabsTrigger value="goals" className="flex-1">Goals</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="general" className="flex flex-col flex-1 px-4 pb-4 mt-0 pt-2">
          <Accordion defaultValue={["q0"]} className="flex flex-col gap-0">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`q${i}`} className="border-b border-[var(--meddle-divider)] last:border-0">
                <AccordionTrigger className="mona-semi-md text-sm text-[var(--meddle-text-primary)] py-4 text-left hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="mona-semi text-sm text-[var(--meddle-text-secondary)] pb-4 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-4">
            <Button className="w-full" variant="outline">
              <ChatCircle size={14} />Contact Support
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="px-4 pb-4 pt-2">
          <p className="mona-semi text-sm text-[var(--meddle-text-secondary)]">Billing information and subscription management.</p>
        </TabsContent>
        <TabsContent value="goals" className="px-4 pb-4 pt-2">
          <p className="mona-semi text-sm text-[var(--meddle-text-secondary)]">Set and track your financial goals.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Blocks() {
  return (
    <div className="min-h-screen bg-[var(--meddle-bg)] px-8 py-10">

      {/* Header */}
      <div className="max-w-[1100px] mx-auto mb-8">
        <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] uppercase tracking-widest mb-2">Meddle DS — Blocks</p>
        <h1 className="mona-display text-4xl text-[var(--meddle-text-primary)] leading-tight tracking-tight">
          Component Blocks
        </h1>
        <p className="mona-semi text-base text-[var(--meddle-text-secondary)] mt-1">
          shadcn/ui blocks restyled with Meddle tokens — ready to bring into Figma.
        </p>
      </div>

      {/* Bento grid */}
      <div className="max-w-[1100px] mx-auto grid grid-cols-12 gap-4">

        {/* Row 1 */}
        {/* Theme config — 3 cols */}
        <div className="col-span-3">
          <ThemeConfigPanel />
        </div>

        {/* QR connect — 3 cols */}
        <div className="col-span-3">
          <QrConnectCard />
        </div>

        {/* Dividend — 6 cols */}
        <div className="col-span-6">
          <DividendCard />
        </div>

        {/* Row 2 */}
        {/* Nav menu — 3 cols */}
        <div className="col-span-3">
          <NavMenuBlock />
        </div>

        {/* Radial chart — 3 cols */}
        <div className="col-span-3">
          <RadialChart />
        </div>

        {/* Preferences — 3 cols */}
        <div className="col-span-3">
          <PreferencesCard />
        </div>

        {/* FAQ accordion — 3 cols */}
        <div className="col-span-3">
          <FaqBlock />
        </div>

      </div>
    </div>
  );
}
