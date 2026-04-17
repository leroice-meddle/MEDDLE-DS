"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Bell,
  MagnifyingGlass,
  Heart,
  ArrowRight,
  Plus,
  Trash,
  PencilSimple,
  Warning,
  CheckCircle,
  Info,
  User,
  CalendarBlank,
  ClockCounterClockwise,
} from "@phosphor-icons/react";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <div>
        <h2 className="mona-display text-xl text-[var(--meddle-text-primary)]">{title}</h2>
        <div className="mt-1 h-px bg-[var(--meddle-divider)]" />
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {label && <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] uppercase tracking-widest">{label}</p>}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export default function ShadcnShowcase() {
  const [inputVal, setInputVal] = useState("");

  return (
    <div className="min-h-screen bg-[var(--meddle-bg)] px-16 py-16">
      <div className="max-w-4xl mx-auto flex flex-col gap-16">

        {/* Header */}
        <div>
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)] uppercase tracking-widest mb-3">
            Meddle DS — Component Showcase
          </p>
          <h1 className="mona-display text-5xl text-[var(--meddle-text-primary)] leading-tight tracking-tight">
            shadcn/ui
          </h1>
          <p className="mona-semi text-base text-[var(--meddle-text-secondary)] mt-2">
            All components reskinned with Meddle design tokens.
          </p>
        </div>

        {/* BUTTONS */}
        <Section title="Buttons">
          <Row label="Variants">
            <Button variant="default">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </Row>
          <Row label="Sizes">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </Row>
          <Row label="With icons">
            <Button variant="default"><Plus />Add patient</Button>
            <Button variant="outline"><MagnifyingGlass />Search</Button>
            <Button variant="secondary"><CalendarBlank />Schedule</Button>
            <Button variant="ghost" size="icon"><Bell /></Button>
            <Button variant="outline" size="icon"><Heart /></Button>
            <Button variant="destructive" size="icon"><Trash /></Button>
          </Row>
          <Row label="States">
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>Disabled outline</Button>
            <Button variant="default">
              Continue <ArrowRight />
            </Button>
          </Row>
        </Section>

        <Separator />

        {/* BADGES */}
        <Section title="Badges">
          <Row label="Variants">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </Row>
          <Row label="Semantic (custom)">
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-primary-muted)] border border-[var(--meddle-border)] text-[var(--meddle-text-secondary)]">Occupational Therapy</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-warning-subtle)] border border-[rgba(196,122,26,0.2)] text-[var(--meddle-warning)]">Escalated</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-info-subtle)] border border-[rgba(44,130,197,0.2)] text-[var(--meddle-info)]">In Review</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[#edf7f1] border border-[rgba(34,139,72,0.2)] text-[#228b48]">New</span>
          </Row>
          <Row label="With icons">
            <Badge variant="default"><CheckCircle />Matched</Badge>
            <Badge variant="secondary"><ClockCounterClockwise />Pending</Badge>
            <Badge variant="destructive"><Warning />Escalated</Badge>
            <Badge variant="outline"><Info />In Review</Badge>
          </Row>
        </Section>

        <Separator />

        {/* CARDS */}
        <Section title="Cards">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Patient Summary</CardTitle>
                <CardDescription>Taylor Woods • Male, 5 YO</CardDescription>
                <CardAction>
                  <Badge variant="secondary">Escalated</Badge>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  ASD Level 3 — Occupational Therapy, daily activities, and functional support required.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <span className="text-xs text-muted-foreground">28 Jan • 44 Days</span>
                <Button size="sm">View details</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Triage Stats</CardTitle>
                <CardDescription>This week's overview</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[
                  { label: "New referrals", value: "12", icon: Plus },
                  { label: "In review", value: "7", icon: ClockCounterClockwise },
                  { label: "Matched", value: "5", icon: CheckCircle },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Icon size={14} />
                      {label}
                    </span>
                    <span className="mona-semi-md text-[var(--meddle-text-primary)]">{value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card size="sm" className="col-span-2">
              <CardHeader>
                <CardTitle>Request Details</CardTitle>
                <CardDescription>Expanded triage card — small variant</CardDescription>
                <CardAction>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Occupational Therapy</Badge>
                    <Badge variant="outline">28 Jan</Badge>
                  </div>
                </CardAction>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4 text-sm">
                {[
                  { label: "Condition", value: "ASD Level 3" },
                  { label: "Symptoms", value: "OT, daily activities, functional support" },
                  { label: "Requirements", value: "Functional Capacity, speech and psychology" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <span className="font-medium text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
                    <span className="text-foreground">{value}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button variant="ghost" size="sm"><PencilSimple />Edit</Button>
                <Button size="sm"><ArrowRight />Details</Button>
              </CardFooter>
            </Card>
          </div>
        </Section>

        <Separator />

        {/* INPUTS */}
        <Section title="Inputs">
          <div className="grid grid-cols-2 gap-6">
            <Row label="Default">
              <div className="flex flex-col gap-1.5 w-full">
                <Label htmlFor="name">Patient name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Taylor Woods"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
              </div>
            </Row>
            <Row label="With icon (custom)">
              <div className="flex flex-col gap-1.5 w-full">
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input id="search" placeholder="Search patients..." className="pl-9" />
                </div>
              </div>
            </Row>
            <Row label="Disabled">
              <div className="flex flex-col gap-1.5 w-full">
                <Label>Match ID</Label>
                <Input placeholder="Auto-generated" disabled />
              </div>
            </Row>
            <Row label="Invalid">
              <div className="flex flex-col gap-1.5 w-full">
                <Label htmlFor="dob">Date of birth</Label>
                <Input id="dob" aria-invalid placeholder="DD/MM/YYYY" />
                <p className="text-xs text-destructive">Invalid date format</p>
              </div>
            </Row>
          </div>
        </Section>

        <Separator />

        {/* AVATARS */}
        <Section title="Avatars">
          <Row label="Sizes">
            {["TW", "SR", "MK", "AL", "JP"].map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-info-subtle)] text-[var(--meddle-info)]">
                  {initials}
                </AvatarFallback>
              </Avatar>
            ))}
          </Row>
          <Row label="With badge">
            <div className="relative">
              <Avatar>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-info-subtle)] text-[var(--meddle-info)]">TW</AvatarFallback>
              </Avatar>
              <span className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-[#228b48] border-2 border-[var(--meddle-bg)]" />
            </div>
            <div className="relative">
              <Avatar>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-warning-subtle)] text-[var(--meddle-warning)]">SR</AvatarFallback>
              </Avatar>
              <span className="absolute -top-0.5 -right-0.5 size-3 rounded-full bg-[var(--meddle-warning)] border-2 border-[var(--meddle-bg)]" />
            </div>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-primary-muted)] text-[var(--meddle-primary)]"><User size={14} /></AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Dr. Kim</span>
                <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">Occupational Therapist</span>
              </div>
            </div>
          </Row>
        </Section>

        <Separator />

        {/* TABS */}
        <Section title="Tabs">
          <Tabs defaultValue="triage">
            <TabsList className="w-full">
              <TabsTrigger value="members" className="flex-1">Members</TabsTrigger>
              <TabsTrigger value="triage" className="flex-1">Triage</TabsTrigger>
              <TabsTrigger value="analytics" className="flex-1">Analytics</TabsTrigger>
            </TabsList>
            <TabsContent value="members">
              <Card>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  Team members and their current workloads.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="triage">
              <Card>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  Active triage cases and escalations.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="analytics">
              <Card>
                <CardContent className="pt-4 text-sm text-muted-foreground">
                  Performance metrics and match rates.
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </Section>

        {/* Footer */}
        <div className="border-t border-[var(--meddle-divider)] pt-8 pb-4">
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)]">
            Meddle DS · shadcn/ui reskinned · Mona Sans VF · Source Serif 4
          </p>
        </div>

      </div>
    </div>
  );
}
