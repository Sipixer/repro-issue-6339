const EXTERNAL_EDIT_ME = "edit this external component and save";

const blocks = Array.from({ length: 140 }, (_, index) => index + 1);

export function ExternalScrollableBlocks() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <p style={{ marginTop: 0, marginBottom: 8 }}>
        External component marker:
        <code
          style={{
            marginLeft: 8,
            padding: "2px 6px",
            borderRadius: 4,
            background: "#1f2937",
            color: "#f9fafb",
          }}
        >
          {EXTERNAL_EDIT_ME}
        </code>
      </p>

      {blocks.map((block) => (
        <section
          key={block}
          style={{
            border: "1px solid #374151",
            borderRadius: 8,
            padding: 16,
            minHeight: 88,
            background: "#0b0f14",
          }}
        >
          <strong>Block #{block}</strong>
          <p style={{ marginBottom: 0, color: "#d1d5db" }}>
            This long list is only here so scrolling is required during HMR
            checks.
          </p>
        </section>
      ))}
    </div>
  );
}
