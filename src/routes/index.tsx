import { createFileRoute } from "@tanstack/react-router";
import { ExternalScrollableBlocks } from "../components/ExternalScrollableBlocks";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const EDIT_ME = "change this value and press Ctrl+S";

function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <section className="mb-6 rounded-lg border border-slate-800 bg-slate-900 p-5">
          <h1 className="mb-3 text-xl font-semibold sm:text-2xl">
            TanStack Start HMR Repro (issue #6339)
          </h1>

          <p className="text-sm text-slate-300">
            Route file:
            <code className="ml-2 rounded bg-slate-800 px-2 py-0.5 text-slate-100">
              src/routes/index.tsx
            </code>
          </p>

          <p className="mt-2 text-sm text-slate-300">
            Edit marker:
            <code className="ml-2 rounded bg-slate-800 px-2 py-0.5 text-slate-100">
              {EDIT_ME}
            </code>
          </p>

          <p className="mt-3 text-sm text-slate-300">
            On affected versions, saving this root route file often triggers a
            hard reload. Symptoms: scroll jumps to top and a white flash is
            visible on this dark page.
          </p>

          <p className="mt-3 text-sm text-slate-300">
            Control check: editing
            <code className="mx-2 rounded bg-slate-800 px-2 py-0.5 text-slate-100">
              src/components/ExternalScrollableBlocks.tsx
            </code>
            should typically HMR without hard reload.
          </p>
        </section>

        <ExternalScrollableBlocks />
      </div>
    </main>
  );
}
