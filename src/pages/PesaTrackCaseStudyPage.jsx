import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import StoreButtons from "../components/StoreButtons";
import { PAGES, PRODUCTS } from "../measurement/index.js";
import { PESATRACK_LINKS } from "../data/pesatrack";

const SECTIONS = [
  {
    title: "The problem",
    body: [
      "Most expense trackers ask for an account, sync your data to a server and fill the screen with ads. For people who just want to know where their money went, that is a lot of trust to hand over before getting any value.",
      "In Tanzania, money also lives in several places at once: cash, a bank account and one or more mobile-money wallets. A useful tracker has to treat those as separate accounts, not as one pile.",
    ],
  },
  {
    title: "What I set out to build",
    body: [
      "A tracker that works fully offline, needs no sign-up and keeps every record on the phone. Logging a transaction should take a few taps, and the numbers (balances, budgets, reports) should always add up.",
    ],
  },
  {
    title: "Key decisions",
    list: [
      ["Local-first storage", "Data lives in a Hive database on the device. There is no backend to run, nothing to leak and nothing that breaks without a connection. The trade-off is that backup is the user's job, so export to CSV and JSON is built in."],
      ["Multiple accounts from day one", "Cash, bank, mobile money and savings each have their own balance, and transfers between them are first-class, so totals stay honest."],
      ["Clean, feature-based architecture", "Each feature (transactions, accounts, budgets, reports) is split into data, domain and presentation layers, with Riverpod for state. Business rules stay out of widgets, which keeps them testable."],
      ["Privacy by default", "Analytics measure how the app is used (screens, feature taps), never what is in it: no amounts, notes or names are ever sent."],
    ],
  },
  {
    title: "Making it dependable",
    body: [
      "A finance app that loses data is worse than no app. After seeing storage errors in crash reports, I made database opening defensive: if a box cannot be read, the app first copies the original file to a backup and only then starts fresh, and if even that fails it keeps the original untouched and runs in memory instead of crashing. Recovery is covered by automated tests, including restoring data from the backup.",
      "The app reports crashes and performance through Firebase Crashlytics and Performance, with storage state attached to each report, so problems can be found without ever collecting financial data.",
    ],
  },
  {
    title: "Stack",
    body: ["Flutter (Android and iOS), Riverpod, Hive, GoRouter, Firebase Analytics, Crashlytics and Performance."],
  },
];

const PesaTrackCaseStudyPage = () => (
  <div
    className="min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden"
    style={{ fontFamily: "'Figtree', sans-serif" }}
  >
    <header className="border-b border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
        <Link
          to="/pesatrack"
          className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
        >
          <FaArrowLeft className="text-xs" />
          PesaTrack
        </Link>
        <span className="text-xs uppercase tracking-[0.2em] text-lime-400/80 font-medium">Case study</span>
      </div>
    </header>

    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <article>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
          PesaTrack: building a private expense tracker that works offline
        </h1>
        <p className="mt-5 text-lg text-white/65 leading-relaxed">
          How and why I built a no-account, local-first money tracker for Android and iOS.
        </p>

        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">{section.title}</h2>
            {section.body?.map((p) => (
              <p key={p} className="text-white/70 leading-relaxed mb-4">
                {p}
              </p>
            ))}
            {section.list && (
              <dl className="space-y-5">
                {section.list.map(([term, desc]) => (
                  <div key={term}>
                    <dt className="font-semibold text-lime-300">{term}</dt>
                    <dd className="text-white/70 leading-relaxed mt-1">{desc}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}

        <section className="mt-14 p-6 rounded-2xl bg-white/[0.04] border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Try PesaTrack</h2>
          <p className="text-white/65 mb-5">Free on Android and iOS. No account needed.</p>
          <StoreButtons
            playStore={PESATRACK_LINKS.playStore}
            appStore={PESATRACK_LINKS.appStore}
            product={PRODUCTS.PESATRACK}
            page={PAGES.PESATRACK_CASE_STUDY}
          />
        </section>
      </article>
    </main>

    <footer className="border-t border-white/5 py-6">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between text-sm text-white/40">
        <p>By Akil Khatri</p>
        <Link to="/" className="hover:text-white/70 transition-colors">
          akilkhatri.com
        </Link>
      </div>
    </footer>
  </div>
);

export default PesaTrackCaseStudyPage;
