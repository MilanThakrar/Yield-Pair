"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { faqs } from "@/lib/demo";
import { formatBps, formatGBP, gbp, quoteBridge } from "@/lib/money";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-blue";

function percentToBps(value: string): bigint {
  const [whole = "0", fraction = ""] = value.replace(/[^\d.]/g, "").split(".");
  const hundredths = `${fraction}00`.slice(0, 2);
  return BigInt(whole || "0") * 100n + BigInt(hundredths || "0");
}

export function FinanceCalculator() {
  const [property, setProperty] = useState("3000000");
  const [amount, setAmount] = useState("2000000");
  const [term, setTerm] = useState("12");
  const [rate, setRate] = useState("12");
  const [fee, setFee] = useState("2");

  const result = useMemo(() => {
    try {
      return {
        quote: quoteBridge({
          propertyPence: gbp(BigInt(property || "0")),
          grossPence: gbp(BigInt(amount || "0")),
          termMonths: Number(term),
          annualBps: percentToBps(rate),
          feeBps: percentToBps(fee),
        }),
        error: "",
      };
    } catch (cause) {
      return { quote: null, error: cause instanceof Error ? cause.message : "Check the figures." };
    }
  }, [property, amount, term, rate, fee]);
  const quote = result.quote;
  const error = result.error;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <form className="grid gap-4 rounded-xl border border-line bg-white p-5" onSubmit={(event) => event.preventDefault()}>
        <Field label="Property value (£)">
          <input className={inputClass} inputMode="numeric" value={property} onChange={(event) => setProperty(event.target.value.replace(/\D/g, ""))} />
        </Field>
        <Field label="Gross loan amount (£)">
          <input className={inputClass} inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))} />
        </Field>
        <Field label="Term (months)">
          <input className={inputClass} inputMode="numeric" value={term} onChange={(event) => setTerm(event.target.value.replace(/\D/g, ""))} />
        </Field>
        <Field label="Illustrative annual rate (%)">
          <input className={inputClass} inputMode="decimal" value={rate} onChange={(event) => setRate(event.target.value)} />
        </Field>
        <Field label="Arrangement fee (%)">
          <input className={inputClass} inputMode="decimal" value={fee} onChange={(event) => setFee(event.target.value)} />
        </Field>
        {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-exception">{error}</p> : null}
      </form>
      <div className="rounded-xl border border-line bg-white p-5">
        <h2 className="text-lg font-semibold">Illustration</h2>
        <p className="mt-1 text-sm text-muted">Not an offer. Interest is a simple rolled-up illustration, not a contract calculation.</p>
        {quote ? (
          <dl className="mt-5 grid gap-3 text-sm">
            {[
              ["Gross advance", formatGBP(quote.grossPence)],
              ["Arrangement fee", formatGBP(quote.feePence)],
              ["Net advance", formatGBP(quote.netAdvancePence)],
              ["Rolled-up interest", formatGBP(quote.rolledInterestPence)],
              ["Illustrative amount repayable", formatGBP(quote.illustrativeRepaymentPence)],
              ["LTV", formatBps(quote.ltvBps)],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-line py-2">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-6 text-sm text-muted">Enter a valid illustration to see the net advance.</p>
        )}
      </div>
    </div>
  );
}

export function FaqSearch() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const groups = ["All", "Borrower", "Investor", "Lender"];
  const results = faqs.filter((item) => {
    const matchesGroup = group === "All" || item[0] === group;
    const haystack = `${item[1]} ${item[2]}`.toLowerCase();
    return matchesGroup && haystack.includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          className={inputClass}
          placeholder="Search questions"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search questions"
        />
        <div className="flex gap-2">
          {groups.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGroup(item)}
              className={`rounded-full px-3 py-2 text-sm ${group === item ? "bg-blue text-white" : "bg-white text-ink ring-1 ring-line"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {results.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">No questions match that search.</p>
      ) : (
        <div className="mt-6 grid gap-3">
          {results.map((item) => (
            <article key={item[1]} className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-blue">{item[0]}</p>
              <h2 className="mt-1 text-base font-semibold">{item[1]}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{item[2]}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("Borrowing");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 10) {
      setState("error");
      return;
    }
    setState("loading");
    window.setTimeout(() => setState("success"), 400);
  }

  if (state === "success") {
    return (
      <div className="rounded-xl border border-line bg-white p-6">
        <h2 className="text-lg font-semibold">Message noted in this preview</h2>
        <p className="mt-2 text-sm text-muted">Nothing was emailed or stored. Use this screen to check the form only.</p>
        <button type="button" className="mt-4 text-sm font-medium text-blue" onClick={() => setState("idle")}>
          Write another
        </button>
      </div>
    );
  }

  return (
    <form className="grid gap-4 rounded-xl border border-line bg-white p-5" onSubmit={submit}>
      <Field label="Name">
        <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Email">
        <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </Field>
      <Field label="Reason">
        <select className={inputClass} value={reason} onChange={(event) => setReason(event.target.value)}>
          <option>Borrowing</option>
          <option>Investing</option>
          <option>Commercial lending</option>
          <option>Something else</option>
        </select>
      </Field>
      <Field label="Message">
        <textarea className={inputClass} rows={5} value={message} onChange={(event) => setMessage(event.target.value)} />
      </Field>
      {state === "error" ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-exception">Add your name, a valid email and a message of at least 10 characters.</p>
      ) : null}
      <button type="submit" disabled={state === "loading"} className="rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {state === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function LoginPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "register" | "reset">("sign-in");
  const [lane, setLane] = useState<"borrower" | "lender" | null>(null);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function continueTo(href: string) {
    if (mode === "reset") {
      if (!email.includes("@")) {
        setNotice("Enter an email address. No reset email is sent in this preview.");
        return;
      }
      setNotice("No password reset email is sent. Authentication arrives in the next milestone.");
      return;
    }
    if (mode === "register" && (password.length < 12 || !email.includes("@"))) {
      setNotice("Use an email address and a password of at least 12 characters. Nothing is stored.");
      return;
    }
    router.push(href);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-xl border border-line bg-white p-6">
        <div className="flex gap-2">
          {(
            [
              ["sign-in", "Sign in"],
              ["register", "Register"],
              ["reset", "Reset password"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setMode(id);
                setNotice("");
              }}
              className={`rounded-full px-3 py-1.5 text-sm ${mode === id ? "bg-navy text-white" : "text-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-3">
          <Field label="Email">
            <input className={inputClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" />
          </Field>
          {mode !== "reset" ? (
            <Field label="Password">
              <input className={inputClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
            </Field>
          ) : null}
        </div>
        <p className="mt-4 text-sm text-muted">Choose a side. Lender continues as an investor or a commercial organisation. Passwords are not checked.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => setLane("borrower")} className={`rounded-xl border px-4 py-4 text-left ${lane === "borrower" ? "border-blue bg-blue/5" : "border-line"}`}>
            <span className="block font-semibold">Borrower</span>
            <span className="mt-1 block text-sm text-muted">Apply for bridging finance</span>
          </button>
          <button type="button" onClick={() => setLane("lender")} className={`rounded-xl border px-4 py-4 text-left ${lane === "lender" ? "border-blue bg-blue/5" : "border-line"}`}>
            <span className="block font-semibold">Lender</span>
            <span className="mt-1 block text-sm text-muted">Investor or commercial organisation</span>
          </button>
        </div>
        {lane === "borrower" ? (
          <button type="button" onClick={() => continueTo("/borrower/dashboard")} className="mt-4 w-full rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white">
            Continue as borrower
          </button>
        ) : null}
        {lane === "lender" ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => continueTo("/investor/dashboard")} className="rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white">
              Private investor
            </button>
            <button type="button" onClick={() => continueTo("/commercial-lender/dashboard")} className="rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white">
              Commercial organisation
            </button>
          </div>
        ) : null}
        {notice ? <p className="mt-4 text-sm text-review">{notice}</p> : null}
      </div>
      <aside className="rounded-xl bg-navy p-6 text-white">
        <h2 className="text-lg font-semibold">Staff demonstration</h2>
        <p className="mt-2 text-sm text-white/75">Administration is not linked from the public menu. Multi-factor authentication is not active yet.</p>
        <button type="button" onClick={() => continueTo("/admin/executive-dashboard")} className="mt-5 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-navy">
          Open administration
        </button>
      </aside>
    </div>
  );
}

export function PurchaseSimulator() {
  const [units, setUnits] = useState(4);
  const count = BigInt(Number.isFinite(units) && units > 0 ? Math.floor(units) : 0);
  const nominalPence = count * 100_000n;
  const accruedPence = count * 310n;
  const feePence = 2_500n;
  const totalPence = nominalPence + accruedPence + feePence;
  const [state, setState] = useState<"idle" | "blocked">("idle");

  return (
    <form
      className="grid gap-4 rounded-xl border border-line bg-white p-5 lg:max-w-xl"
      onSubmit={(event) => {
        event.preventDefault();
        setState("blocked");
      }}
    >
      <Field label="Units (£1,000 nominal)">
        <input className={inputClass} type="number" min={1} max={180} value={units} onChange={(event) => setUnits(Number(event.target.value))} />
      </Field>
      <dl className="grid gap-2 text-sm">
        <div className="flex justify-between"><dt className="text-muted">Clean price</dt><dd>{formatGBP(nominalPence)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Accrued interest illustration</dt><dd>{formatGBP(accruedPence)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted">Fee</dt><dd>{formatGBP(feePence)}</dd></div>
        <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatGBP(totalPence)}</dd></div>
      </dl>
      <button type="submit" className="rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white">Review purchase</button>
      {state === "blocked" ? (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-review">
          No units were reserved and no cash moved. Live issuance and settlement are switched off.
        </p>
      ) : null}
    </form>
  );
}

export function StatePreview({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"ready" | "loading" | "empty" | "error" | "success">("ready");
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Preview states">
        {(["ready", "loading", "empty", "error", "success"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setState(item)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${state === item ? "bg-navy text-white" : "bg-white text-muted ring-1 ring-line"}`}
          >
            {item}
          </button>
        ))}
      </div>
      {state === "loading" ? <p className="rounded-xl border border-line bg-white p-8 text-sm text-muted">Loading demonstration records…</p> : null}
      {state === "empty" ? <p className="rounded-xl border border-dashed border-line bg-white p-8 text-sm text-muted">Nothing is recorded for this view yet.</p> : null}
      {state === "error" ? <p className="rounded-xl border border-red-100 bg-red-50 p-8 text-sm text-exception">The demonstration record could not be read. Retry the preview.</p> : null}
      {state === "success" ? <p className="mb-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-positive">Checked in this preview. No regulated action was saved.</p> : null}
      {state === "ready" || state === "success" ? children : null}
    </div>
  );
}

export function TaskList({ tasks }: { tasks: { title: string; meta: string; done?: boolean }[] }) {
  const [done, setDone] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(tasks.map((task) => [task.title, Boolean(task.done)])),
  );
  return (
    <ul className="grid gap-3">
      {tasks.map((task) => (
        <li key={task.title} className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={done[task.title]}
            onChange={() => setDone((current) => ({ ...current, [task.title]: !current[task.title] }))}
            aria-label={task.title}
          />
          <span>
            <span className={done[task.title] ? "text-positive" : "text-ink"}>{task.title}</span>
            <span className="mt-0.5 block text-xs text-muted">{task.meta}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ContactDrawer() {
  const [open, setOpen] = useState("Alex Davies");
  const people = [
    ["Alex Davies", "Carter Properties Ltd", "Borrower", "Managing director", "alex.davies@carterproperties.example", "+44 7700 900123", "London"],
    ["Emma Rhodes", "Rhodes Capital", "Investor", "Investment director", "emma@rhodescapital.example", "+44 7700 900456", "Manchester"],
    ["Michael Singh", "Singh & Co. Finance", "Commercial lender", "Director", "michael@singhfinance.example", "+44 7700 900789", "Birmingham"],
    ["Laura Bennett", "Bennett Developments", "Borrower", "Director", "laura@bennettdev.example", "+44 7700 900321", "Leeds"],
  ];
  const selected = people.find((person) => person[0] === open) ?? people[0];

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-muted">
              {["Contact", "Company", "Type", "Status"].map((column) => (
                <th key={column} className="border-b border-line px-4 py-3 font-medium">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person[0]} className={person[0] === selected[0] ? "bg-blue/5" : undefined}>
                <td className="px-4 py-3">
                  <button type="button" className="font-medium text-ink" onClick={() => setOpen(person[0])}>
                    {person[0]}
                  </button>
                  <span className="block text-xs text-muted">{person[3]}</span>
                </td>
                <td className="px-4 py-3">{person[1]}</td>
                <td className="px-4 py-3">{person[2]}</td>
                <td className="px-4 py-3 text-positive">Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="rounded-xl border border-line bg-white p-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">{selected[0]}</h2>
            <p className="text-sm text-muted">{selected[3]} · {selected[1]}</p>
          </div>
          <button type="button" className="text-sm text-muted" onClick={() => setOpen(people[0][0])} aria-label="Close details">
            Close
          </button>
        </div>
        <dl className="mt-4 grid gap-2 text-sm">
          <div><dt className="text-muted">Email</dt><dd>{selected[4]}</dd></div>
          <div><dt className="text-muted">Phone</dt><dd>{selected[5]}</dd></div>
          <div><dt className="text-muted">City</dt><dd>{selected[6]}</dd></div>
          <div><dt className="text-muted">Type</dt><dd>{selected[2]}</dd></div>
        </dl>
        <p className="mt-4 text-sm leading-6 text-muted">Notes stay on the contact. Personal identity documents are not shown here.</p>
      </aside>
    </div>
  );
}
