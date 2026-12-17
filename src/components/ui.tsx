import Link from "next/link";
import { demoNotice } from "@/lib/demo";

export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${inverted ? "text-white" : "text-navy"}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0866FF" />
        <path d="M8 22V14.5L16 8l8 6.5V22" fill="none" stroke="white" strokeWidth="2.2" />
        <path d="M12 22v-5.2h8V22" fill="none" stroke="white" strokeWidth="2.2" />
      </svg>
      Yield Pair
    </span>
  );
}

export function DemoBanner() {
  return (
    <p className="bg-navy px-4 py-2 text-center text-xs leading-5 text-white/90">
      {demoNotice}{" "}
      <Link href="/screens" className="font-medium text-white underline decoration-white/40 underline-offset-2">
        Screen index
      </Link>
    </p>
  );
}

const tones = {
  positive: "bg-emerald-50 text-positive",
  review: "bg-amber-50 text-review",
  neutral: "bg-blue-50 text-blue",
  exception: "bg-red-50 text-exception",
};

export function StatusPill({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof tones;
  children: React.ReactNode;
}) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: React.ReactNode;
}) {
  return (
    <article className="rounded-xl border border-line bg-white p-4 shadow-[0_1px_2px_rgba(11,23,48,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">{value}</p>
          {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
        </div>
        {icon ? <span className="grid size-10 place-items-center rounded-full bg-blue/10 text-blue">{icon}</span> : null}
      </div>
    </article>
  );
}

export function DataTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-muted">
            {columns.map((column) => (
              <th key={column} className="border-b border-line px-3 py-3 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-line/80 last:border-0">
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`} className="px-3 py-3 text-ink">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(11,23,48,0.04)]">
      <header className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm font-medium text-blue hover:underline">
      {children}
    </Link>
  );
}
