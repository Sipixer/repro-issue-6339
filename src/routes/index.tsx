import { createFileRoute } from "@tanstack/react-router";
import { ExternalScrollableBlocks } from "../components/ExternalScrollableBlocks";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const EDIT_ME = "change this value and press Ctrl+S";

function HomePage() {
  return (
    <main
      style={{
        fontFamily: "ui-monospace, Menlo, Monaco, Consolas, monospace",
        lineHeight: 1.5,
        maxWidth: 960,
        margin: "0 auto",
        padding: 24,
        minHeight: "100vh",
        color: "#f9fafb",
        background: "#030712",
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
        On affected versions, saving this root route file often triggers a hard
        reload. Symptoms: scroll jumps to top and you can see a white flash on
        this dark page.
      </p>
      <p style={{ marginBottom: 20 }}>
        Control check: editing
        <code
          style={{
            marginLeft: 8,
            marginRight: 8,
            padding: "2px 6px",
            background: "#1f2937",
          }}
        >
          src/components/ExternalScrollableBlocks.tsx
        </code>
        should typically HMR without hard reload.
      </p>

      <ExternalScrollableBlocks />
    </main>
  );
}
