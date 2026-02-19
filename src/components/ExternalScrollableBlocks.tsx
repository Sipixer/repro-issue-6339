const EXTERNAL_EDIT_ME = "edit this external component and save";

const blocks = Array.from({ length: 140 }, (_, index) => index + 1);

export function ExternalScrollableBlocks() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-300">
        External component marker:
        <code className="ml-2 rounded bg-slate-800 px-2 py-0.5 text-slate-100">
          {EXTERNAL_EDIT_ME}
        </code>
      </p>

      {blocks.map((block) => (
        <section
          key={block}
          className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3"
        >
          <strong className="text-sm font-semibold text-slate-100">
            Block #{block}
          </strong>
          <p className="mt-1 text-sm text-slate-300">
            This long list is only here so scrolling is required during HMR
            checks.
          </p>
        </section>
      ))}
    </div>
  );
}
