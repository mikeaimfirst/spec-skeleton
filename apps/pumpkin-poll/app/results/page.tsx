import { ResultsRanking } from "@/components/ResultsRanking";
import { NavBar } from "@/components/NavBar";

export const metadata = {
  title: "Results - PumpkinPoll",
  description: "Live costume ranking by vote count.",
};

/**
 * ResultsPage  (/results)
 *
 * Server shell: renders the NavBar and delegates the live ranking to the
 * client component ResultsRanking, which re-reads localStorage whenever
 * votes change in the same tab.
 */
export default function ResultsPage() {
  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-orange-50 px-4 py-8 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-orange-700 sm:text-4xl">
            Rankings
          </h1>
          <p className="mt-2 text-sm text-orange-500 sm:text-base">
            Live standings - updates as votes are cast
          </p>
        </header>

        <section aria-label="Vote rankings" className="mx-auto max-w-2xl">
          <ResultsRanking />
        </section>
      </main>
    </>
  );
}
