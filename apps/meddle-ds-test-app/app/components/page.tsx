"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  Plus, Trash, PencilSimple, MagnifyingGlass, Bell, ArrowRight,
  Heart, Warning, CheckCircle, Info, User, DotsThree,
  CalendarBlank, DownloadSimple, Share, Gear, SignOut,
  Star, ArrowUp, Spinner,
} from "@phosphor-icons/react";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="mona-semi text-[10px] text-[var(--meddle-text-secondary)] uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-6 scroll-mt-24">
      <div className="flex items-center gap-4">
        <h2 className="mona-display text-lg text-[var(--meddle-text-primary)] whitespace-nowrap">{title}</h2>
        <div className="flex-1 h-px bg-[var(--meddle-divider)]" />
      </div>
      {children}
    </section>
  );
}

const nav = ["Button","Badge","Card","Input","Select","Textarea","Checkbox","Switch","Progress","Skeleton","Avatar","Tabs","Dialog","Tooltip","Popover","Dropdown"];

export default function Components() {
  const [progress, setProgress] = useState(62);
  const [switchOn, setSwitchOn] = useState(true);
  const [checked, setChecked] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--meddle-bg)]">

      {/* Sticky nav */}
      <header className="sticky top-0 z-20 bg-[var(--meddle-bg)]/80 backdrop-blur-xl border-b border-[var(--meddle-divider)] px-8 py-3 flex items-center gap-6 overflow-x-auto">
        <span className="mona-display text-sm text-[var(--meddle-primary)] shrink-0">Components</span>
        <div className="flex items-center gap-1">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}
              className="mona-semi text-xs text-[var(--meddle-text-secondary)] px-3 py-1.5 rounded-lg hover:bg-[var(--meddle-primary-transparent)] hover:text-[var(--meddle-text-primary)] transition-colors whitespace-nowrap">
              {n}
            </a>
          ))}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-8 py-12 flex flex-col gap-14">

        {/* Hero */}
        <div>
          <h1 className="mona-display text-5xl text-[var(--meddle-text-primary)] leading-tight tracking-tight">
            shadcn/ui
          </h1>
          <p className="mona-semi text-base text-[var(--meddle-text-secondary)] mt-2">
            Every component. Meddle tokens. One page.
          </p>
        </div>

        {/* ── BUTTON ── */}
        <Section id="button" title="Button">
          <Block title="Variants">
            <Button variant="default"><Plus />Add patient</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline"><CalendarBlank />Schedule</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive"><Trash />Delete</Button>
            <Button variant="link">Link button</Button>
          </Block>
          <Block title="Sizes">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon"><Bell /></Button>
            <Button size="icon" variant="outline"><Heart /></Button>
            <Button size="icon" variant="ghost"><MagnifyingGlass /></Button>
          </Block>
          <Block title="States">
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>Disabled outline</Button>
            <Button><Spinner className="animate-spin" />Loading...</Button>
            <Button variant="default">Continue <ArrowRight /></Button>
          </Block>
        </Section>

        {/* ── BADGE ── */}
        <Section id="badge" title="Badge">
          <Block title="Variants">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </Block>
          <Block title="With icons">
            <Badge variant="default"><CheckCircle />Matched</Badge>
            <Badge variant="secondary"><CalendarBlank />Scheduled</Badge>
            <Badge variant="destructive"><Warning />Escalated</Badge>
            <Badge variant="outline"><Info />In Review</Badge>
          </Block>
          <Block title="Meddle semantic">
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-primary-muted)] border border-[var(--meddle-border)] text-[var(--meddle-text-secondary)]">Occupational Therapy</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-warning-subtle)] border border-[rgba(196,122,26,0.2)] text-[var(--meddle-warning)]">Escalated</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[var(--meddle-info-subtle)] border border-[rgba(44,130,197,0.2)] text-[var(--meddle-info)]">In Review</span>
            <span className="mona-semi text-[10px] px-2.5 py-1.5 rounded-full bg-[#edf7f1] border border-[rgba(34,139,72,0.2)] text-[#228b48]">Matched</span>
          </Block>
        </Section>

        {/* ── CARD ── */}
        <Section id="card" title="Card">
          <div className="grid grid-cols-2 gap-4 w-full">
            <Card className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
              <CardHeader>
                <CardTitle>Patient Summary</CardTitle>
                <CardDescription>Taylor Woods · Male, 5 YO</CardDescription>
                <CardAction><Badge variant="secondary">Escalated</Badge></CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">ASD Level 3 — Occupational Therapy, daily activities, and functional support required.</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <span className="text-xs text-muted-foreground">28 Jan · 44 Days</span>
                <Button size="sm">View <ArrowRight /></Button>
              </CardFooter>
            </Card>

            <Card className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
              <CardHeader>
                <CardTitle>Weekly Stats</CardTitle>
                <CardDescription>Triage overview</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[["New referrals","12"],["In review","7"],["Matched","5"]].map(([l,v]) => (
                  <div key={l} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{l}</span>
                    <span className="mona-semi-md text-[var(--meddle-text-primary)]">{v}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card size="sm" className="col-span-2 bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
              <CardHeader>
                <CardTitle>Request Details</CardTitle>
                <CardDescription>Small variant · expanded triage card</CardDescription>
                <CardAction><div className="flex gap-2"><Badge variant="secondary">OT</Badge><Badge variant="outline">28 Jan</Badge></div></CardAction>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4 text-sm">
                {[["Condition","ASD Level 3"],["Symptoms","OT, daily activities"],["Requirements","FCE, speech, psychology"]].map(([l,v]) => (
                  <div key={l} className="flex flex-col gap-1">
                    <span className="font-medium text-xs text-muted-foreground uppercase tracking-wide">{l}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                <Button variant="ghost" size="sm"><PencilSimple />Edit</Button>
                <Button size="sm">Details <ArrowRight /></Button>
              </CardFooter>
            </Card>
          </div>
        </Section>

        {/* ── INPUT ── */}
        <Section id="input" title="Input">
          <div className="grid grid-cols-2 gap-6 w-full">
            <Block title="Default">
              <div className="flex flex-col gap-1.5 w-full">
                <Label>Patient name</Label>
                <Input placeholder="e.g. Taylor Woods" />
              </div>
            </Block>
            <Block title="With icon">
              <div className="flex flex-col gap-1.5 w-full">
                <Label>Search</Label>
                <div className="relative">
                  <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search patients..." className="pl-9" />
                </div>
              </div>
            </Block>
            <Block title="Disabled">
              <div className="flex flex-col gap-1.5 w-full">
                <Label>Match ID</Label>
                <Input placeholder="Auto-generated" disabled />
              </div>
            </Block>
            <Block title="Invalid">
              <div className="flex flex-col gap-1.5 w-full">
                <Label>Date of birth</Label>
                <Input aria-invalid placeholder="DD/MM/YYYY" />
                <p className="text-xs text-destructive">Invalid date format</p>
              </div>
            </Block>
          </div>
        </Section>

        {/* ── SELECT ── */}
        <Section id="select" title="Select">
          <Block title="Default">
            <Select>
              <SelectTrigger className="w-48"><SelectValue placeholder="Select specialty" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ot">Occupational Therapy</SelectItem>
                <SelectItem value="physio">Physiotherapy</SelectItem>
                <SelectItem value="speech">Speech Therapy</SelectItem>
                <SelectItem value="psych">Psychology</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="review">In Review</SelectItem>
                <SelectItem value="matched">Matched</SelectItem>
                <SelectItem value="escalated">Escalated</SelectItem>
              </SelectContent>
            </Select>
          </Block>
        </Section>

        {/* ── TEXTAREA ── */}
        <Section id="textarea" title="Textarea">
          <Block title="Default">
            <div className="flex flex-col gap-1.5 w-full max-w-md">
              <Label>Clinical notes</Label>
              <Textarea placeholder="Add notes about this patient's triage case..." rows={4} />
            </div>
          </Block>
        </Section>

        {/* ── CHECKBOX ── */}
        <Section id="checkbox" title="Checkbox">
          <Block title="States">
            {[
              { id: "c1", label: "At home visits", checked: true },
              { id: "c2", label: "In practice", checked: false },
              { id: "c3", label: "Telehealth", checked: true },
              { id: "c4", label: "Disabled option", checked: false, disabled: true },
            ].map(({ id, label, checked: c, disabled }) => (
              <div key={id} className="flex items-center gap-2">
                <Checkbox id={id} defaultChecked={c} disabled={disabled} />
                <Label htmlFor={id} className={disabled ? "opacity-40" : ""}>{label}</Label>
              </div>
            ))}
          </Block>
        </Section>

        {/* ── SWITCH ── */}
        <Section id="switch" title="Switch">
          <Block title="States">
            <div className="flex items-center gap-2">
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} id="sw1" />
              <Label htmlFor="sw1">At Home visits {switchOn ? "(on)" : "(off)"}</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch defaultChecked id="sw2" />
              <Label htmlFor="sw2">Telehealth</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch disabled id="sw3" />
              <Label htmlFor="sw3" className="opacity-40">Disabled</Label>
            </div>
          </Block>
        </Section>

        {/* ── PROGRESS ── */}
        <Section id="progress" title="Progress">
          <Block title="Values">
            <div className="flex flex-col gap-3 w-full max-w-sm">
              {[[progress, "Triage completion"],[78,"Match rate"],[34,"Pending review"]].map(([v, l]) => (
                <div key={String(l)} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span className="mona-semi text-xs text-[var(--meddle-text-secondary)]">{l}</span>
                    <span className="mona-semi-md text-xs text-[var(--meddle-text-primary)]">{v}%</span>
                  </div>
                  <Progress value={Number(v)} />
                </div>
              ))}
            </div>
          </Block>
        </Section>

        {/* ── SKELETON ── */}
        <Section id="skeleton" title="Skeleton">
          <Block title="Card loading state">
            <div className="flex flex-col gap-3 w-72">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-xl" />
                <div className="flex flex-col gap-1.5 flex-1">
                  <Skeleton className="h-3 w-3/4 rounded" />
                  <Skeleton className="h-2.5 w-1/2 rounded" />
                </div>
              </div>
              <Skeleton className="h-3 w-full rounded" />
              <Skeleton className="h-3 w-5/6 rounded" />
              <Skeleton className="h-3 w-4/6 rounded" />
              <div className="flex gap-2 mt-1">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          </Block>
        </Section>

        {/* ── AVATAR ── */}
        <Section id="avatar" title="Avatar">
          <Block title="Initials">
            {["TW","SR","MK","AL","JP","DK"].map((i) => (
              <Avatar key={i}>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-info-subtle)] text-[var(--meddle-info)]">{i}</AvatarFallback>
              </Avatar>
            ))}
          </Block>
          <Block title="With presence dot">
            {[["TW","#228b48"],["SR","var(--meddle-warning)"],["MK","var(--meddle-primary)"]].map(([i,c]) => (
              <div key={i} className="relative">
                <Avatar>
                  <AvatarFallback className="mona-display text-xs bg-[var(--meddle-info-subtle)] text-[var(--meddle-info)]">{i}</AvatarFallback>
                </Avatar>
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[var(--meddle-bg)]" style={{ background: c }} />
              </div>
            ))}
          </Block>
          <Block title="With name">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback className="mona-display text-xs bg-[var(--meddle-primary-muted)] text-[var(--meddle-primary)]"><User size={14}/></AvatarFallback>
              </Avatar>
              <div>
                <p className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Dr. Sarah Kim</p>
                <p className="mona-semi text-xs text-[var(--meddle-text-secondary)]">Occupational Therapist</p>
              </div>
            </div>
          </Block>
        </Section>

        {/* ── TABS ── */}
        <Section id="tabs" title="Tabs">
          <Block title="Default">
            <Tabs defaultValue="triage" className="w-full">
              <TabsList className="w-full">
                <TabsTrigger value="members" className="flex-1">Members</TabsTrigger>
                <TabsTrigger value="triage" className="flex-1">Triage</TabsTrigger>
                <TabsTrigger value="analytics" className="flex-1">Analytics</TabsTrigger>
              </TabsList>
              <TabsContent value="members">
                <Card className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
                  <CardContent className="pt-4 text-sm text-muted-foreground">Team members and their current workloads.</CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="triage">
                <Card className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
                  <CardContent className="pt-4 text-sm text-muted-foreground">Active triage cases and escalations.</CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="analytics">
                <Card className="bg-[var(--meddle-glass-bg)] backdrop-blur-xl border-[var(--meddle-glass-border)]">
                  <CardContent className="pt-4 text-sm text-muted-foreground">Performance metrics and match rates.</CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </Block>
        </Section>

        {/* ── DIALOG ── */}
        <Section id="dialog" title="Dialog">
          <Block title="Trigger">
            <Dialog>
              <DialogTrigger className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-all hover:bg-primary/80">
                <Plus size={14} />Add Speciality
              </DialogTrigger>
              <DialogContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)]">
                <DialogHeader>
                  <DialogTitle className="mona-display text-lg">Add Speciality</DialogTitle>
                  <DialogDescription className="mona-semi text-sm">Add a new speciality to your scope of practice.</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                  <div className="flex flex-col gap-1.5">
                    <Label>Speciality name</Label>
                    <Input placeholder="e.g. Physiotherapy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Description</Label>
                    <Textarea placeholder="Brief description..." rows={3} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Save speciality</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-destructive/10 text-destructive text-sm font-medium transition-all hover:bg-destructive/20">
                <Trash size={14} />Delete case
              </DialogTrigger>
              <DialogContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)]">
                <DialogHeader>
                  <DialogTitle className="mona-display text-lg">Are you sure?</DialogTitle>
                  <DialogDescription>This will permanently delete Taylor Woods' triage case. This action cannot be undone.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button variant="destructive">Delete</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Block>
        </Section>

        {/* ── TOOLTIP ── */}
        <Section id="tooltip" title="Tooltip">
          <Block title="On buttons">
            {([
              [Bell, "Notifications (5)"],
              [Share, "Share patient record"],
              [DownloadSimple, "Export as PDF"],
              [Star, "Mark as priority"],
            ] as [React.ElementType, string][]).map(([Icon, tip]) => (
              <Tooltip key={tip}>
                <TooltipTrigger className="inline-flex items-center justify-center size-8 rounded-lg border border-border bg-background hover:bg-muted transition-colors">
                  <Icon size={16} />
                </TooltipTrigger>
                <TooltipContent><p className="mona-semi text-xs">{tip}</p></TooltipContent>
              </Tooltip>
            ))}
          </Block>
        </Section>

        {/* ── POPOVER ── */}
        <Section id="popover" title="Popover">
          <Block title="Content">
            <Popover>
              <PopoverTrigger className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted transition-colors">
                <CalendarBlank size={14} />Pick date
              </PopoverTrigger>
              <PopoverContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)] w-64">
                <div className="flex flex-col gap-3">
                  <p className="mona-semi-md text-sm text-[var(--meddle-text-primary)]">Select a date</p>
                  <Input type="date" />
                  <Button size="sm" className="w-full">Confirm</Button>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted transition-colors">
                <ArrowUp size={14} />Filter status
              </PopoverTrigger>
              <PopoverContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)] w-52">
                <div className="flex flex-col gap-2">
                  <p className="mona-semi-md text-xs text-[var(--meddle-text-secondary)] uppercase tracking-wide mb-1">Status</p>
                  {["New","In Review","Matched","Escalated"].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <Checkbox id={s} defaultChecked={s !== "Escalated"} />
                      <Label htmlFor={s} className="mona-semi text-sm">{s}</Label>
                    </div>
                  ))}
                  <Separator className="my-1" />
                  <Button size="sm" variant="outline" className="w-full">Reset</Button>
                </div>
              </PopoverContent>
            </Popover>
          </Block>
        </Section>

        {/* ── DROPDOWN ── */}
        <Section id="dropdown" title="Dropdown Menu">
          <Block title="Actions">
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted transition-colors">
                <DotsThree size={16} weight="bold" />Options
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)]">
                <DropdownMenuLabel className="mona-semi-md text-xs">Taylor Woods</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="mona-semi text-sm gap-2"><User size={14}/>View profile</DropdownMenuItem>
                <DropdownMenuItem className="mona-semi text-sm gap-2"><PencilSimple size={14}/>Edit case</DropdownMenuItem>
                <DropdownMenuItem className="mona-semi text-sm gap-2"><Share size={14}/>Share record</DropdownMenuItem>
                <DropdownMenuItem className="mona-semi text-sm gap-2"><DownloadSimple size={14}/>Export PDF</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="mona-semi text-sm gap-2"><Gear size={14}/>Settings</DropdownMenuItem>
                <DropdownMenuItem className="mona-semi text-sm gap-2 text-destructive"><SignOut size={14}/>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center size-8 rounded-lg hover:bg-muted transition-colors">
                <DotsThree size={16} weight="bold" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[var(--meddle-surface-2)]/90 backdrop-blur-xl border-[var(--meddle-glass-border)]">
                <DropdownMenuItem className="mona-semi text-sm gap-2"><PencilSimple size={14}/>Edit</DropdownMenuItem>
                <DropdownMenuItem className="mona-semi text-sm gap-2 text-destructive"><Trash size={14}/>Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Block>
        </Section>

        {/* Footer */}
        <div className="border-t border-[var(--meddle-divider)] pt-8">
          <p className="mona-semi text-xs text-[var(--meddle-text-secondary)]">
            Meddle DS · shadcn/ui · Mona Sans VF · Phosphor Icons · Tailwind v4
          </p>
        </div>

      </div>
    </div>
  );
}
