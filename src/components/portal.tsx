"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ContactDrawer, PurchaseSimulator, StatePreview, TaskList } from "@/components/interactive";
import { DataTable, DemoBanner, Panel, StatCard, StatusPill, TextLink, Wordmark } from "@/components/ui";
import { bookTotals, contacts, deals, files, invoices, meetings, messages, personas, pipelineStages, presentation } from "@/lib/demo";
import { adapters } from "@/lib/adapters";
import { featureFlags } from "@/lib/features";
import { formatBps, formatGBP } from "@/lib/money";
import { can, roleLabel, roles } from "@/lib/permissions";
import type { Role } from "@/lib/permissions";
import { hrefFor, screens, screensIn, type Area, type Screen } from "@/lib/screens";

const groups: Record<Exclude<Area, "public">, { label: string; ids: number[] }[]> = {
  borrower: [
    { label: "Overview", ids: [18] },
    { label: "Application", ids: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28] },
    { label: "Facility", ids: [29, 30, 31] },
    { label: "Account", ids: [32, 33] },
  ],
  investor: [
    { label: "Portfolio", ids: [34, 44, 45, 46, 47, 48, 49] },
    { label: "Market", ids: [35, 36, 37, 38, 39, 40, 41, 42, 43, 52] },
    { label: "Account", ids: [50, 51] },
  ],
  commercial: [
    { label: "Desk", ids: [53, 54, 55, 56, 57, 58] },
    { label: "Funding", ids: [59, 60, 61] },
    { label: "Setup", ids: [62, 63, 64] },
  ],
  admin: [
    { label: "Overview", ids: [65] },
    { label: "CRM", ids: [66, 67, 68, 69, 70, 71, 72] },
    { label: "Credit", ids: [73, 74, 75, 79, 80, 81] },
    { label: "Compliance", ids: [76, 77, 78] },
    { label: "Book", ids: [82, 83, 84, 85, 86] },
    { label: "Distribution", ids: [87, 88, 89, 90] },
    { label: "Market", ids: [91, 92] },
    { label: "Finance", ids: [93, 94, 95, 96, 97] },
    { label: "Platform", ids: [98, 99, 100] },
  ],
};

const areaCopy: Record<Exclude<Area, "public">, { eyebrow: string; person: string; detail: string }> = {
  borrower: { eyebrow: "Client portal", person: personas.borrower.name, detail: personas.borrower.organisation },
  investor: { eyebrow: "Investor portal", person: "Emma Rhodes", detail: "Private investor" },
  commercial: { eyebrow: "Commercial desk", person: personas.crm.name, detail: personas.crm.role },
  admin: { eyebrow: "Platform admin", person: personas.admin.name, detail: personas.admin.role },
};

function toneFor(status: string): "positive" | "review" | "neutral" | "exception" {
  if (status === "Live" || status === "Completed" || status === "Paid" || status === "Accepted") return "positive";
  if (status === "Draft") return "neutral";
  if (status === "Rejected") return "exception";
  return "review";
}

export function PortalShell({ area, children }: { area: Exclude<Area, "public">; children: React.ReactNode }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [account, setAccount] = useState(false);
  const [query, setQuery] = useState("");
  const copy = areaCopy[area];
  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return screens
      .filter((screen) => (area === "admin" ? true : screen.area !== "admin"))
      .filter((screen) => `${screen.title} ${screen.purpose}`.toLowerCase().includes(needle))
      .slice(0, 8);
  }, [area, query]);

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[240px_1fr]">
      <aside className={`${menu ? "block" : "hidden"} border-b border-white/10 bg-navy text-white lg:block lg:min-h-screen`}>
        <div className="flex h-full flex-col">
          <div className="px-4 py-5">
            <Link href="/" aria-label="Yield Pair home">
              <Wordmark inverted />
            </Link>
            <p className="mt-2 text-xs text-white/50">{copy.eyebrow}</p>
          </div>
          <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-6" aria-label={copy.eyebrow}>
            {groups[area].map((group) => (
              <div key={group.label}>
                <p className="px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">{group.label}</p>
                <ul className="mt-1">
                  {screensIn(area)
                    .filter((screen) => group.ids.includes(screen.id))
                    .map((screen) => {
                      const active = pathname === screen.route;
                      return (
                        <li key={screen.id}>
                          <Link
                            href={screen.route}
                            onClick={() => setMenu(false)}
                            className={`block rounded-lg px-2 py-1.5 text-sm ${active ? "bg-blue font-medium text-white" : "text-white/75 hover:bg-white/5 hover:text-white"}`}
                            aria-current={active ? "page" : undefined}
                          >
                            {screen.title}
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
      <div className="min-w-0">
        <DemoBanner />
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-white px-4 py-3">
          <button type="button" className="rounded-lg px-2 py-1 text-sm lg:hidden" onClick={() => setMenu((value) => !value)} aria-expanded={menu}>
            Menu
          </button>
          <div className="relative min-w-0 flex-1">
            <label className="sr-only" htmlFor="portal-search">Search screens</label>
            <input
              id="portal-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search screens, deals or documents"
              className="w-full rounded-full border border-line bg-canvas px-4 py-2 text-sm outline-none focus:border-blue"
            />
            {matches.length > 0 ? (
              <ul className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-line bg-white shadow-lg">
                {matches.map((screen) => (
                  <li key={screen.id}>
                    <Link href={hrefFor(screen)} className="block px-4 py-2 text-sm hover:bg-canvas" onClick={() => setQuery("")}>
                      {screen.title}
                      <span className="ml-2 text-muted">{screen.area}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="relative">
            <button type="button" className="rounded-full px-2 py-1 text-sm" onClick={() => setAccount((value) => !value)} aria-expanded={account}>
              {copy.person}
            </button>
            {account ? (
              <div className="absolute right-0 z-30 mt-2 w-64 rounded-xl border border-line bg-white p-3 text-sm shadow-lg">
                <p className="font-semibold">{copy.person}</p>
                <p className="text-muted">{copy.detail}</p>
                <div className="mt-3 grid gap-1">
                  <Link className="rounded-lg px-2 py-1 hover:bg-canvas" href="/borrower/dashboard">Borrower portal</Link>
                  <Link className="rounded-lg px-2 py-1 hover:bg-canvas" href="/investor/dashboard">Investor portal</Link>
                  <Link className="rounded-lg px-2 py-1 hover:bg-canvas" href="/commercial-lender/dashboard">Commercial desk</Link>
                  <Link className="rounded-lg px-2 py-1 hover:bg-canvas" href="/admin/executive-dashboard">Staff demonstration</Link>
                  <Link className="rounded-lg px-2 py-1 hover:bg-canvas" href="/public/login-and-registration">Switch sign-in</Link>
                </div>
              </div>
            ) : null}
          </div>
        </header>
        <div className="px-4 py-6 lg:px-6">{children}</div>
      </div>
    </div>
  );
}

function BorrowerDashboard() {
  return (
    <div className="grid gap-4">
      <section className="overflow-hidden rounded-xl bg-navy text-white">
        <div className="bg-[linear-gradient(120deg,#0b1730_20%,#16315f_55%,#0866ff_140%)] px-6 py-8">
          <p className="text-sm text-white/70">Client portal</p>
          <h1 className="mt-1 text-3xl font-semibold">Welcome back, Alex</h1>
          <p className="mt-2 text-sm text-white/75">Here is an overview of your bridging application, documents and next steps.</p>
        </div>
      </section>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active projects" value="2" />
        <StatCard label="Pending approval" value="1" />
        <StatCard label="Completed" value="3" hint="Milestones on Riverside" />
        <StatCard label="Requested facility" value={formatGBP(deals[0].amount)} hint="Synthetic" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <Panel title="Project progress" action={<TextLink href="/borrower/application-tracker">View project</TextLink>}>
          <p className="text-sm text-muted">Riverside Apartments · Manchester</p>
          <p className="mt-3 text-3xl font-semibold text-blue">72%</p>
          <div className="mt-3 h-2 rounded-full bg-canvas"><div className="h-2 w-[72%] rounded-full bg-blue" /></div>
          <ol className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
            {["Application", "Due diligence", "Approval", "Funding", "Completion"].map((step, index) => (
              <li key={step} className={index < 3 ? "text-positive" : index === 3 ? "text-blue" : "text-muted"}>
                {step}
                <span className="block">{index < 3 ? "Complete" : index === 3 ? "In progress" : "Upcoming"}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Next milestones">
          <ul className="grid gap-3 text-sm">
            <li>Submit final documents <span className="block text-xs text-muted">Due 18 Dec 2026</span></li>
            <li>Facility drawdown <span className="block text-xs text-muted">Target 16 Jan 2027</span></li>
            <li>Valuation update <span className="block text-xs text-muted">Due 28 Dec 2026</span></li>
          </ul>
        </Panel>
        <aside className="rounded-xl bg-navy p-5 text-white">
          <h2 className="text-lg font-semibold">Need support?</h2>
          <p className="mt-2 text-sm text-white/75">The relationship team can talk through documents. This does not start a live case.</p>
          <Link href="/borrower/messages" className="mt-4 block rounded-lg bg-blue px-4 py-2.5 text-center text-sm font-semibold">Contact support</Link>
          <div className="mt-5 rounded-xl bg-white p-4 text-ink">
            <p className="text-xs text-muted">Your relationship manager</p>
            <p className="mt-1 font-semibold">{personas.relationship.name}</p>
            <p className="text-sm text-muted">{personas.relationship.title}</p>
            <p className="mt-2 text-sm">{personas.relationship.phone}</p>
            <p className="text-sm">{personas.relationship.email}</p>
          </div>
        </aside>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Shared files" action={<TextLink href="/borrower/document-centre">View all</TextLink>}>
          <ul className="grid gap-3 text-sm">
            {files.map((file) => (
              <li key={file[0]} className="flex items-center justify-between gap-3">
                <span><span className="font-medium">{file[0]}</span><span className="block text-xs text-muted">{file[1]} · {file[2]} · {file[3]}</span></span>
                <StatusPill tone={toneFor(file[4])}>{file[4]}</StatusPill>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Invoices" action={<TextLink href="/borrower/existing-loans">View all</TextLink>}>
          <ul className="grid gap-3 text-sm">
            {invoices.map((invoice) => (
              <li key={invoice[0]} className="flex items-center justify-between">
                <span>{invoice[0]} · {invoice[1]}</span>
                <span className="text-right">{invoice[2]}<span className="block text-xs text-muted">{invoice[3]}</span></span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Messages" action={<TextLink href="/borrower/messages">View all</TextLink>}>
          <ul className="grid gap-3 text-sm">
            {messages.map((message) => (
              <li key={message[1]}><span className="font-medium">{message[0]}</span><span className="block text-muted">{message[1]}</span><span className="text-xs text-muted">{message[2]}</span></li>
            ))}
          </ul>
        </Panel>
        <Panel title="Upcoming meetings">
          <ul className="grid gap-3 text-sm">
            {meetings.map((meeting) => (
              <li key={meeting[1]} className="flex gap-3"><span className="grid size-12 place-items-center rounded-lg bg-blue/10 text-xs font-semibold text-blue">{meeting[0]}</span><span>{meeting[1]}<span className="block text-xs text-muted">{meeting[2]} · {meeting[3]}</span></span></li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function InvestorDashboard() {
  return (
    <div className="grid gap-4">
      <div>
        <p className="text-sm text-muted">Investor portal</p>
        <h1 className="text-3xl font-semibold">Good afternoon, Emma</h1>
        <p className="mt-1 text-sm text-muted">Holdings and cash below are synthetic. Nothing has been purchased.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Settled cash" value="£42,000.00" hint="Reserved £0" />
        <StatCard label="Nominal invested" value="£8,000.00" hint="8 units" />
        <StatCard label="Income illustration" value="£60.00" hint="Not paid" />
        <StatCard label="Next maturity" value="18 Dec 2027" />
      </div>
      <Panel title="Primary illustration" action={<TextLink href="/investor/primary-marketplace">Browse</TextLink>}>
        <DataTable
          columns={["Instrument", "Coupon", "LTV", "Units left", "Status"]}
          rows={[["YP-INS-200", "9.00%", "66.67%", "180", "Illustration"]]}
        />
      </Panel>
    </div>
  );
}

function CommercialDashboard() {
  const totals = bookTotals();
  const slices = pipelineStages.map((stage) => ({
    stage,
    count: deals.filter((deal) => deal.status === stage).length,
  }));
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Good morning, James</h1>
          <p className="mt-1 text-sm text-muted">Synthetic book for the commercial desk. Not a track record.</p>
        </div>
        <Link href="/commercial-lender/pipeline" className="rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white">Create new deal</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active deals" value={String(totals.pipelineCount)} hint="Excludes completed" />
        <StatCard label="Pipeline value" value={formatGBP(totals.amount)} />
        <StatCard label="Live or funding" value={formatGBP(totals.invested)} />
        <StatCard label="Commercial lenders" value={String(totals.lenders)} hint="Synthetic directory" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <Panel title="Pipeline composition">
          <svg viewBox="0 0 320 120" className="h-36 w-full" role="img" aria-label="Synthetic pipeline chart">
            <polyline fill="none" stroke="#0866FF" strokeWidth="3" points="10,90 70,78 130,70 190,58 250,46 310,34" />
            <polyline fill="none" stroke="#8eb6ff" strokeWidth="3" points="10,100 70,92 130,86 190,78 250,70 310,60" />
          </svg>
          <p className="text-xs text-muted">Shape only. It is not historical performance.</p>
        </Panel>
        <Panel title="Deals by stage">
          <ul className="grid gap-2 text-sm">
            {slices.map((slice) => (
              <li key={slice.stage} className="flex justify-between"><span>{slice.stage}</span><span>{slice.count}</span></li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <Panel title="Active deal pipeline" action={<TextLink href="/admin/loan-book">View all</TextLink>}>
          <DataTable
            columns={["Deal", "Amount", "LTV", "Status"]}
            rows={deals.map((deal) => [deal.name, formatGBP(deal.amount), formatBps(deal.ltvBps), deal.status])}
          />
        </Panel>
        <Panel title="Recent activity">
          <ul className="grid gap-3 text-sm">
            <li>New application submitted · Oakwood Development</li>
            <li>Due diligence completed · Riverside Apartments</li>
            <li>Lender joined the directory · Cole Commercial Finance</li>
            <li>Valuation file added · Maple House</li>
          </ul>
        </Panel>
        <Panel title="My tasks">
          <TaskList
            tasks={[
              { title: "Review valuation report", meta: "Oakwood Development · Due today" },
              { title: "Approve borrower documents", meta: "Maple House · Due today" },
              { title: "Compliance check", meta: "Not run · provider offline" },
              { title: "Chase outstanding information", meta: "West End Refurbishment", done: true },
            ]}
          />
        </Panel>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const provider = adapters.identity();
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Admin dashboard</h1>
          <p className="mt-1 text-sm text-muted">Demonstration operations. Integrations are not connected.</p>
        </div>
        <StatusPill tone="review">Last 30 days · synthetic</StatusPill>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Directory contacts" value={String(contacts.length)} hint="Not production users" />
        <StatCard label="Loan records" value={String(deals.length)} />
        <StatCard label="Automation rules" value="0" hint="Nothing runs" />
        <StatCard label="Pending approvals" value="4" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="System status">
          <ul className="grid gap-2 text-sm">
            {["Platform shell", "Workflow engine", "Integrations", "Document storage", "Notifications"].map((item) => (
              <li key={item} className="flex justify-between"><span>{item}</span><StatusPill tone="neutral">Demonstration</StatusPill></li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{provider.detail}</p>
        </Panel>
        <Panel title="Quick actions">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link className="rounded-lg bg-canvas px-3 py-3" href="/admin/roles-and-permissions">Edit roles</Link>
            <Link className="rounded-lg bg-canvas px-3 py-3" href="/admin/settings-and-audit">System settings</Link>
            <Link className="rounded-lg bg-canvas px-3 py-3" href="/admin/compliance-dashboard">Compliance</Link>
            <Link className="rounded-lg bg-canvas px-3 py-3" href="/admin/settings-and-audit">Audit log</Link>
          </div>
        </Panel>
      </div>
      <Panel title="Workflow">
        <ol className="grid gap-2 text-sm sm:grid-cols-4">
          {["Application submitted", "Compliance checks", "Underwriting", "Publish only after approval"].map((step) => (
            <li key={step} className="rounded-lg bg-canvas px-3 py-4">{step}</li>
          ))}
        </ol>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Recent audit log" action={<TextLink href="/admin/settings-and-audit">View full log</TextLink>}>
          <DataTable
            columns={["When", "Actor", "Action"]}
            rows={[
              ["17 Dec 2026 14:27", "Sarah Jones", "Edited a draft workflow"],
              ["17 Dec 2026 13:58", "Mark Taylor", "Added a compliance analyst"],
              ["17 Dec 2026 12:41", "Emma Reed", "Left YP-INS-200 unpublished"],
            ]}
          />
        </Panel>
        <Panel title="Integrations">
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {["Identity", "Open Banking", "eSignatures", "Document storage", "Companies House", "Payments"].map((item) => (
              <li key={item} className="rounded-lg border border-line px-3 py-3">{item}<span className="block text-xs text-exception">Not connected</span></li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function Kanban() {
  return (
    <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
      {pipelineStages.map((stage) => (
        <section key={stage} className="rounded-xl bg-white p-3">
          <h2 className="text-sm font-semibold">{stage}</h2>
          <ul className="mt-3 grid gap-2">
            {deals.filter((deal) => deal.status === stage).map((deal) => (
              <li key={deal.reference} className="rounded-lg border border-line p-3 text-sm">
                <p className="font-medium">{deal.name}</p>
                <p className="text-muted">{formatGBP(deal.amount)}</p>
                <p className="text-xs text-muted">Next: review the file</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Generic({ screen }: { screen: Screen }) {
  const content = presentation(screen);
  return (
    <div className="grid gap-4">
      <div>
        <p className="text-sm text-muted">{screen.purpose}</p>
        <h1 className="text-3xl font-semibold">{screen.title}</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {content.fields.map((field) => (
          <article key={field.label} className="rounded-xl border border-line bg-white p-4">
            <h2 className="text-xs font-medium uppercase tracking-wide text-muted">{field.label}</h2>
            <p className="mt-2 text-sm">{field.value}</p>
          </article>
        ))}
      </div>
      <Panel title="Related demonstration records">
        <DataTable columns={content.columns} rows={content.rows} />
      </Panel>
      <p className="text-sm text-muted">Actions on this screen do not publish, settle, pay or change a balance.</p>
    </div>
  );
}

function PermissionsTable() {
  const sample: Role[] = ["borrower", "investor", "commercial_lender", "sales", "credit_approver", "super_admin", "auditor"];
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-muted">
            {["Role", "Publish", "Decide credit", "Post journal", "Alter balance", "Grant permission"].map((column) => (
              <th key={column} className="border-b border-line px-3 py-3 font-medium">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sample.map((role) => (
            <tr key={role} className="border-b border-line last:border-0">
              <td className="px-3 py-3 capitalize">{roleLabel(role)}</td>
              {[
                can(role, "application.publish"),
                can(role, "credit.decide"),
                can(role, "ledger.post"),
                can(role, "balance.alter"),
                can(role, "permission.grant"),
              ].map((allowed, index) => (
                <td key={index} className="px-3 py-3">{allowed ? "Allowed" : "Denied"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-3 py-3 text-xs text-muted">Twelve roles are defined. A maker cannot approve their own critical action. MFA is not active.</p>
    </div>
  );
}

export function PortalScreen({ screen }: { screen: Screen }) {
  let body = <Generic screen={screen} />;
  if (screen.id === 18) body = <BorrowerDashboard />;
  if (screen.id === 34) body = <InvestorDashboard />;
  if (screen.id === 38) {
    body = (
      <div className="grid gap-4">
        <h1 className="text-3xl font-semibold">Purchase units</h1>
        <p className="text-sm text-muted">Simulate a purchase of YP-INS-200. Settlement is off.</p>
        <PurchaseSimulator />
      </div>
    );
  }
  if (screen.id === 53) body = <CommercialDashboard />;
  if (screen.id === 65) body = <AdminDashboard />;
  if (screen.id === 66) {
    body = (
      <div className="grid gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Contacts</h1>
          <p className="text-sm text-muted">Borrowers, investors and commercial lenders in one directory.</p>
        </div>
        <ContactDrawer />
      </div>
    );
  }
  if (screen.id === 67) {
    body = (
      <div className="grid gap-4">
        <h1 className="text-3xl font-semibold">Pipeline board</h1>
        <Kanban />
      </div>
    );
  }
  if (screen.id === 99) {
    body = (
      <div className="grid gap-4">
        <h1 className="text-3xl font-semibold">Roles and permissions</h1>
        <PermissionsTable />
        <p className="text-sm text-muted">{roles.length} roles. Dual approval is required for credit decisions, funding, settlement and permission changes.</p>
      </div>
    );
  }
  if (screen.id === 100) {
    body = (
      <div className="grid gap-4">
        <h1 className="text-3xl font-semibold">Settings and audit</h1>
        <div className="grid gap-3 md:grid-cols-2">
          {Object.entries(featureFlags).map(([key, enabled]) => (
            <article key={key} className="rounded-xl border border-line bg-white p-4">
              <h2 className="font-semibold">{key}</h2>
              <p className="mt-1 text-sm">{enabled ? "On" : "Off"}</p>
            </article>
          ))}
        </div>
        <Panel title="Audit events">
          <DataTable columns={["When", "Actor", "Action", "Object"]} rows={[["17 Dec 2026", "James Davis", "Viewed settings", "feature flags"]]} />
        </Panel>
        <p className="text-sm text-muted">Audit rows are not editable from this screen. Providers remain {adapters.payments().status.replaceAll("_", " ")}.</p>
      </div>
    );
  }

  return <StatePreview>{body}</StatePreview>;
}
