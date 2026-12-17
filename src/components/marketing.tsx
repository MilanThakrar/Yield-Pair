import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm, FaqSearch, FinanceCalculator, LoginPanel } from "@/components/interactive";
import { DemoBanner, StatusPill, Wordmark } from "@/components/ui";
import { deals } from "@/lib/demo";
import { bookIllustration, bridgeExample, formatBps, formatGBP } from "@/lib/money";
import { products } from "@/lib/products";
import { hrefFor, screensIn } from "@/lib/screens";

const headerLinks = [
  { href: "/public/borrowing-overview", label: "Borrow" },
  { href: "/public/investing-overview", label: "Invest" },
  { href: "/public/commercial-lenders", label: "Commercial" },
  { href: "/public/how-it-works", label: "How it works" },
  { href: "/public/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="Yield Pair home">
          <Wordmark inverted />
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-white/80 lg:flex" aria-label="Public">
          {headerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/public/login-and-registration" className="rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/10">
            Log in
          </Link>
          <Link href="/public/bridging-finance" className="rounded-lg bg-blue px-3 py-2 text-sm font-semibold text-white">
            Apply for finance
          </Link>
        </div>
      </div>
      <nav className="flex gap-4 overflow-x-auto px-4 pb-3 text-sm text-white/80 lg:hidden" aria-label="Public mobile">
        {headerLinks.map((link) => (
          <Link key={link.href} href={link.href} className="shrink-0">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const columns = [
    { title: "Borrow", ids: [2, 3, 4, 10, 11] },
    { title: "Invest", ids: [5, 6, 7, 8, 12] },
    { title: "Company", ids: [9, 13, 14, 15, 17, 16] },
  ];
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <Wordmark inverted />
          <p className="mt-4 text-sm leading-6 text-white/70">
            A UK-first private credit marketplace. Bridging finance is the first product. This environment is a demonstration.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-3 grid gap-2 text-sm text-white/70">
              {screensIn("public")
                .filter((screen) => column.ids.includes(screen.id))
                .map((screen) => (
                  <li key={screen.id}>
                    <Link href={hrefFor(screen)} className="hover:text-white">
                      {screen.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/60">
        Capital is at risk. Nothing on this site is an offer, a listing or a promise of liquidity.
      </p>
    </footer>
  );
}

function Frame({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <SiteHeader />
      <main>
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-blue-2">Yield Pair</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">{lede}</p>
          </div>
        </section>
        <div className="mx-auto max-w-6xl px-4 py-10">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}

export function HomePage() {
  const example = bridgeExample();
  return (
    <>
      <DemoBanner />
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-navy text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(8,102,255,0.45),transparent_42%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="text-sm font-medium text-blue-2">UK bridging finance</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                A smarter way to borrow.
                <span className="mt-2 block text-blue-2">A better way to invest.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
                Borrowers apply for bridging finance. Yield Pair reviews and underwrites. Commercial lenders may fund a whole loan or, with consent, buy a lead. Eligible economic interests can later be shown in £1,000 units. This preview does not issue, trade or take money.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/public/bridging-finance" className="rounded-lg bg-blue px-5 py-3 text-sm font-semibold text-white">
                  Apply for finance
                </Link>
                <Link href="/public/investing-overview" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy">
                  Explore investments
                </Link>
              </div>
              <ul className="mt-8 grid gap-2 text-sm text-white/70 sm:grid-cols-3">
                <li>Bridging finance first</li>
                <li>Eligibility before any allocation</li>
                <li>Live trading switched off</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl">
              <div className="rounded-xl bg-white p-4 text-ink">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Illustration · £1,000 units</p>
                  <StatusPill>Not a live offer</StatusPill>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-canvas p-3"><dt className="text-muted">Property</dt><dd className="font-semibold">{formatGBP(example.propertyPence)}</dd></div>
                  <div className="rounded-lg bg-canvas p-3"><dt className="text-muted">Loan</dt><dd className="font-semibold">{formatGBP(example.loanPence)}</dd></div>
                  <div className="rounded-lg bg-canvas p-3"><dt className="text-muted">LTV</dt><dd className="font-semibold">{formatBps(example.ltvBps)}</dd></div>
                  <div className="rounded-lg bg-canvas p-3"><dt className="text-muted">Coupon</dt><dd className="font-semibold">{formatBps(example.couponBps)}</dd></div>
                </dl>
                <p className="mt-4 text-sm text-muted">
                  {example.units.toString()} units, {example.retained.toString()} retained, {example.distributable.toString()} distributable. Retention applies to Yield Pair-originated distribution, not to a broker-only loan.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line bg-white">
          <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Borrow against property", "One application can cover more than one asset."],
              ["Reviewed before it is shown", "Publication is a staff decision, never a borrower action."],
              ["Commercial funding", "A lender can take a whole loan or a consented lead."],
              ["Later products", "Business lending, development and invoice finance stay in the registry."],
            ].map(([title, copy]) => (
              <li key={title}>
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted">{copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">One platform</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight">Borrowers, investors, commercial lenders and staff share one record.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Borrower portal", "Draft, submit and track a bridging application.", "/borrower/dashboard"],
              ["Investor portal", "Review illustrations, holdings and a simulated market.", "/investor/dashboard"],
              ["Commercial desk", "Criteria, anonymised matches and lead controls.", "/commercial-lender/dashboard"],
              ["Underwriting", "Valuation, legal, credit and an independent decision.", "/public/underwriting"],
              ["Servicing", "Balances, interest and redemptions stay on the loan.", "/public/how-it-works"],
              ["Administration", "Reached from staff sign-in, not from this menu.", "/public/login-and-registration"],
            ].map(([title, copy, href]) => (
              <Link key={title} href={href} className="rounded-xl border border-line bg-white p-5 hover:border-blue">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-3xl font-semibold tracking-tight">Three journeys</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["Borrow", "Tell us the company, the owners, the property and the exit. A submitted version stays frozen."],
                ["Invest", "Eligibility comes first. Units are £1,000 nominal. There is no guaranteed buyer."],
                ["Commercial fund", "Match on hard limits, then see only what consent allows."],
              ].map(([title, copy], index) => (
                <article key={title} className="rounded-xl bg-canvas p-5">
                  <p className="text-sm font-semibold text-blue">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Anonymised preview, not a market.</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Cards hide the borrower. Coupon, LTV and term are illustrations drawn from the synthetic book. They are not available to buy.
            </p>
            <Link href="/public/marketplace-preview" className="mt-5 inline-flex text-sm font-semibold text-blue">
              Open the marketplace preview
            </Link>
          </div>
          <div className="grid gap-3">
            {deals.slice(0, 3).map((deal) => (
              <article key={deal.reference} className="flex items-center justify-between rounded-xl border border-line bg-white p-4">
                <div>
                  <p className="font-semibold">{deal.city} · {deal.product}</p>
                  <p className="text-sm text-muted">{deal.termMonths} months · borrower name withheld</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-semibold">{formatBps(deal.couponBps)}</p>
                  <p className="text-muted">LTV {formatBps(deal.ltvBps)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-navy text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold">Ready to look at bridging?</h2>
              <p className="mt-2 max-w-xl text-sm text-white/70">Apply for finance, or read the risks before you explore investments. Eligibility is gated.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/public/bridging-finance" className="rounded-lg bg-blue px-4 py-3 text-sm font-semibold">Apply for finance</Link>
              <Link href="/public/risk-and-regulatory-information" className="rounded-lg bg-white px-4 py-3 text-sm font-semibold text-navy">Read the risks</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export function PublicScreen({ slug }: { slug: string }) {
  const example = bridgeExample();
  const economics = bookIllustration();
  if (slug === "home") return <HomePage />;

  const pages: Record<string, { title: string; lede: string; body: React.ReactNode }> = {
    "borrowing-overview": {
      title: "Borrowing",
      lede: "Bridging finance is available to apply for. Later products are visible so the platform can grow without a second site.",
      body: (
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <article key={product.id} className="rounded-xl border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <StatusPill tone={product.status === "active" ? "positive" : "neutral"}>{product.status}</StatusPill>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
                <div><dt className="text-muted">Eligibility</dt><dd>{product.status === "active" ? "UK property security" : "Not open"}</dd></div>
                <div><dt className="text-muted">Terms</dt><dd>{product.status === "active" ? "Short dated" : "Unset"}</dd></div>
                <div><dt className="text-muted">Security</dt><dd>{product.secured ? "Secured" : "Product-specific"}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      ),
    },
    "bridging-finance": {
      title: "Bridging finance",
      lede: "A short-term facility secured on property, reviewed by Yield Pair before anyone else sees it.",
      body: (
        <div className="grid gap-4 lg:grid-cols-2">
          <dl className="rounded-xl border border-line bg-white p-5 text-sm">
            {[
              ["Loan range", "£150,000 to £10,000,000, subject to review"],
              ["Term", "Commonly 3 to 18 months"],
              ["LTV", "Set against the valuation basis and prior charges"],
              ["Fees", "Arrangement, valuation, legal and servicing"],
              ["Enquiry", "An enquiry is not an application and not an offer"],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[140px_1fr] gap-3 border-b border-line py-3 last:border-0">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl bg-white p-5">
            <h2 className="text-lg font-semibold">Start with the facts</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Use the calculator for an illustration, then open a draft in the borrower portal. Nothing is submitted until you choose to.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/public/finance-calculator" className="rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white">Estimate costs</Link>
              <Link href="/borrower/new-application" className="rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white">Open a draft</Link>
            </div>
          </div>
        </div>
      ),
    },
    "finance-calculator": {
      title: "Finance calculator",
      lede: "Estimate a net advance from value, amount, term, rate and fees. The result is an illustration.",
      body: <FinanceCalculator />,
    },
    "investing-overview": {
      title: "Investing",
      lede: "Eligible investors may later hold £1,000 nominal units. Buying is switched off, and eligibility is required before any allocation.",
      body: (
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-xl border border-line bg-white p-5 lg:col-span-2">
            <h2 className="text-lg font-semibold">Worked example</h2>
            <p className="mt-2 text-sm text-muted">A £200,000 loan on a £300,000 property. Not a forecast and not available.</p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
              {[
                ["Units", example.units.toString()],
                ["Retained", example.retained.toString()],
                ["Distributable", example.distributable.toString()],
                ["LTV", formatBps(example.ltvBps)],
                ["Coupon", formatBps(example.couponBps)],
                ["Denomination", "£1,000"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-canvas p-3"><dt className="text-muted">{label}</dt><dd className="font-semibold">{value}</dd></div>
              ))}
            </dl>
          </article>
          <article className="rounded-xl border border-line bg-white p-5 text-sm leading-6">
            <h2 className="text-lg font-semibold">Before you continue</h2>
            <p className="mt-2 text-muted">Risk sits with the investor. Retention is an economic interest, not a promise to buy units back. A company wrapper does not itself make someone a professional client.</p>
            <Link href="/public/risk-and-regulatory-information" className="mt-4 inline-flex font-semibold text-blue">Risk and regulatory information</Link>
          </article>
        </div>
      ),
    },
    "marketplace-preview": {
      title: "Marketplace preview",
      lede: "Anonymised cards. Asset type, LTV, coupon and term only.",
      body: (
        <div className="grid gap-4 md:grid-cols-2">
          {deals.map((deal) => (
            <article key={deal.reference} className="rounded-xl border border-line bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{deal.city}</h2>
                <StatusPill tone="neutral">Anonymised</StatusPill>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-muted">Asset type</dt><dd>Bridging, property</dd></div>
                <div><dt className="text-muted">LTV</dt><dd>{formatBps(deal.ltvBps)}</dd></div>
                <div><dt className="text-muted">Coupon</dt><dd>{formatBps(deal.couponBps)}</dd></div>
                <div><dt className="text-muted">Term</dt><dd>{deal.termMonths} months</dd></div>
              </dl>
            </article>
          ))}
        </div>
      ),
    },
    "loan-preview": {
      title: "Loan preview",
      lede: "An approved-style summary using the worked example. It has not been published and it cannot be bought.",
      body: (
        <article className="rounded-xl border border-line bg-white p-6">
          <h2 className="text-xl font-semibold">Illustration YP-INS-200</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <div><dt className="text-muted">Security</dt><dd>First legal charge over a single property. Investors do not each receive the charge.</dd></div>
            <div><dt className="text-muted">Valuation</dt><dd>{formatGBP(example.propertyPence)} stated value. No live valuation has been instructed.</dd></div>
            <div><dt className="text-muted">Risk</dt><dd>Exit, valuation and liquidity risk. Coupon {formatBps(example.couponBps)} is illustrative.</dd></div>
            <div><dt className="text-muted">Exit</dt><dd>Sale or refinance of the property. There is no guaranteed refinance.</dd></div>
          </dl>
        </article>
      ),
    },
    "resale-explained": {
      title: "Resale",
      lede: "A holder might later offer units to another eligible investor. Demand, price and timing are uncertain.",
      body: (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Buyer demand", "A listing does not create a buyer. Yield Pair does not promise to make a market."],
            ["Discounts", "A resale can clear at a premium or a discount to nominal. Accrued interest is shown separately."],
            ["No guaranteed exit", "There is no buyback. Retained units cannot be sold below the retention policy."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-line bg-white p-5">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      ),
    },
    "commercial-lenders": {
      title: "Commercial lenders",
      lede: "Fund a whole loan, acquire an eligible loan, or buy a lead after consent. Previews stay anonymised.",
      body: (
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-line bg-white p-5 text-sm leading-6">
            <h2 className="text-lg font-semibold">Criteria come first</h2>
            <p className="mt-2 text-muted">Hard exclusions cover amount, geography, asset, LTV, charge, term and the lender’s own eligibility. What remains can be ranked. An exclusive lead cannot be sold twice.</p>
            <p className="mt-3 text-muted">Registration in this preview does not open a data room or take a fee.</p>
          </div>
          <Link href="/public/login-and-registration" className="rounded-xl bg-navy p-5 text-white">
            <h2 className="text-lg font-semibold">Continue as a commercial organisation</h2>
            <p className="mt-2 text-sm text-white/75">Choose Lender, then Commercial organisation.</p>
          </Link>
        </div>
      ),
    },
    "how-it-works": {
      title: "How it works",
      lede: "Borrow, invest, or fund as a commercial organisation. The record underneath is the same.",
      body: (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Borrow", ["Create a draft", "Add the company, owners and property", "Submit a frozen version", "Review offers", "Draw only after conditions"]],
            ["Invest", ["Read the risks", "Complete eligibility later", "Review an approved snapshot", "Simulate a purchase", "Hold or list units only when trading is on"]],
            ["Commercial fund", ["Set criteria", "See anonymised matches", "Buy a lead only with consent", "Offer terms", "Fund a whole loan or acquire one"]],
          ].map(([title, steps]) => (
            <article key={title as string} className="rounded-xl border border-line bg-white p-5">
              <h2 className="text-lg font-semibold">{title as string}</h2>
              <ol className="mt-3 grid gap-2 text-sm text-muted">
                {(steps as string[]).map((step, index) => (
                  <li key={step}>{index + 1}. {step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      ),
    },
    underwriting: {
      title: "Underwriting",
      lede: "Distribution waits for valuation, legal work, credit assessment and an independent decision.",
      body: (
        <ol className="grid gap-3">
          {[
            ["Valuation", "The basis, date and amount are recorded. A missing report blocks distribution."],
            ["Legal", "Title, charge ranking and perfection are evidenced before funds move."],
            ["Credit", "LTV includes prior ranking debt where it remains. The exit needs a contingency."],
            ["Approval", "The person who prepares a recommendation cannot approve their own decision."],
          ].map(([title, copy], index) => (
            <li key={title} className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-semibold text-blue">0{index + 1}</p>
              <h2 className="mt-1 font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-muted">{copy}</p>
            </li>
          ))}
        </ol>
      ),
    },
    "co-investment-policy": {
      title: "Co-investment",
      lede: "Where Yield Pair originates and distributes a loan, it keeps an economic interest until repayment. That retention is not implied on a broker-only loan.",
      body: (
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-line bg-white p-5 text-sm leading-6">
            <h2 className="text-lg font-semibold">What is shown</h2>
            <p className="mt-2 text-muted">The actual retained amount, the ranking, and any change. On the worked example that is {example.retained.toString()} of {example.units.toString()} units. Retention is not a guarantee of value, liquidity or repayment.</p>
          </article>
          <article className="rounded-xl border border-line bg-white p-5 text-sm leading-6">
            <h2 className="text-lg font-semibold">Where the spread sits</h2>
            <p className="mt-2 text-muted">
              On a £5m illustration at 12% borrower and 9% investor, with 90% sold, borrower interest is {formatGBP(economics.borrowerInterestPence)}, investor interest is {formatGBP(economics.investorInterestPence)}, and gross retained interest is {formatGBP(economics.grossRetainedPence)}, including {formatGBP(economics.retainedCapitalInterestPence)} on retained capital. This is not a profit forecast.
            </p>
          </article>
        </div>
      ),
    },
    about: {
      title: "About Yield Pair",
      lede: "Yield Pair operates one marketplace for private credit, starting with bridging finance.",
      body: (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Team", "Named appointments are not published in this preview."],
            ["Contact", "Use the contact form. Messages are not delivered."],
            ["Verified credentials", "No regulatory status, company number or permission is claimed here."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-line bg-white p-5">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      ),
    },
    faqs: {
      title: "FAQs",
      lede: "Questions for borrowers, investors and commercial lenders.",
      body: <FaqSearch />,
    },
    contact: {
      title: "Contact",
      lede: "Send a note about borrowing, investing or commercial lending. This form does not leave the browser.",
      body: <ContactForm />,
    },
    "login-and-registration": {
      title: "Log in or register",
      lede: "Choose borrower or lender. Lender then chooses a private investor or a commercial organisation.",
      body: <LoginPanel />,
    },
    "risk-and-regulatory-information": {
      title: "Risk and regulatory information",
      lede: "Read this before exploring investments. It is a disclosure, not a permission.",
      body: (
        <div className="grid gap-4">
          {[
            ["Capital risk", "You can lose some or all of the amount committed. A coupon is not a promise."],
            ["Liquidity", "Units may not sell. A discount is possible. There is no guaranteed exit."],
            ["Fees", "Borrower fees, servicing fees and any future trading fees reduce what is left. The calculator shows an illustration only."],
            ["Privacy", "Do not upload production identity documents. No provider is connected, and this preview is not a lawful-basis notice."],
            ["Regulatory gate", "Lending, broking, promotions, investor classification, custody and trading permissions are for legal advice. They are not hardcoded, and live issuance stays off."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-xl border border-line bg-white p-5">
              <h2 className="font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      ),
    },
  };

  const page = pages[slug];
  if (!page) notFound();
  return (
    <Frame title={page.title} lede={page.lede}>
      {page.body}
    </Frame>
  );
}
