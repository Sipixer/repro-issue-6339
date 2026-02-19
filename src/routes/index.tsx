import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

declare global {
  interface Window {
    __reproFirstPageLoadAt?: string;
  }
}

const EDIT_ME = "change this value and press Ctrl+S";

const firstPageLoadAt =
  typeof window === "undefined"
    ? "server-render"
    : (window.__reproFirstPageLoadAt ??= new Date().toISOString());

const blocks = Array.from({ length: 140 }, (_, index) => index + 1);

function HomePage() {
  return (
    <main
      style={{
        fontFamily: "ui-monospace, Menlo, Monaco, Consolas, monospace",
        lineHeight: 1.5,
        maxWidth: 960,
        margin: "0 auto",
        padding: 24,
      }}
    >
      <h1 style={{ marginBottom: 12 }}>
        TanStack Start HMR Repro (issue #6339)
      </h1>
      <p style={{ margin: 0 }}>
        Route file:
        <code
          style={{ marginLeft: 8, padding: "2px 6px", background: "#f0f0f0" }}
        >
          src/routes/index.tsx
        </code>
      </p>
      <p style={{ marginBottom: 4 }}>
        Edit marker:
        <code
          style={{ marginLeft: 8, padding: "2px 6px", background: "#f0f0f0" }}
        >
          {EDIT_ME}
        </code>
      </p>
      <p style={{ marginTop: 0 }}>
        First page load at (stays stable with HMR, changes on full reload):
        <code
          style={{ marginLeft: 8, padding: "2px 6px", background: "#f0f0f0" }}
        >
          {firstPageLoadAt}
        </code>
      </p>
      <p style={{ marginBottom: 20 }}>
        Steps: scroll down, edit this file, save. Broken behavior is a hard
        reload that sends the page back to the top.
      </p>

      <div style={{ display: "grid", gap: 12 }}>
        {blocks.map((block) => (
          <section
            key={block}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: 16,
              minHeight: 88,
            }}
          >
            <strong>Block #{block}</strong>
            <p style={{ marginBottom: 0 }}>
              This long list is only here so scrolling is required during HMR
              checks.
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
