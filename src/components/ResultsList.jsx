function ResultsList({ ideas, savedIds, onSave, isLoading = false, error = null, hasGenerated = false }) {
  const savedSet = new Set(savedIds);
  const showIdleEmpty = !isLoading && !error && !hasGenerated;
  const showNoResults = !isLoading && !error && hasGenerated && ideas.length === 0;
  const showResults = !isLoading && !error && ideas.length > 0;

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-labelledby="generated-ideas-heading"
      aria-busy={isLoading}
    >
      <div className="mb-4">
        <h2 id="generated-ideas-heading" className="text-lg font-semibold text-slate-900">
          Generated Ideas
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Title and outline suggestions from your latest prompt.
        </p>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center gap-3 py-10" role="status">
          <span
            className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600"
            aria-hidden="true"
          />
          <p className="text-sm text-slate-500">Generating ideas...</p>
        </div>
      )}

      {error && !isLoading && (
        <div
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          <p className="font-medium">Generation failed</p>
          <p className="mt-1">{error}</p>
          <p className="mt-2 text-red-600">Check your topic and try Generate Ideas again.</p>
        </div>
      )}

      {showIdleEmpty && (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
          <p className="text-sm font-medium text-slate-700">No results yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Enter a topic above and click Generate Ideas to see title and outline suggestions.
          </p>
        </div>
      )}

      {showNoResults && (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
          <p className="text-sm font-medium text-slate-700">No ideas were generated</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a more specific topic or a different tone and length.
          </p>
        </div>
      )}

      {showResults && (
        <ul className="space-y-4">
          {ideas.map((idea) => {
            const isSaved = savedSet.has(idea.id);

            return (
              <li
                key={idea.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900">{idea.title}</h3>
                  <button
                    type="button"
                    onClick={() => onSave(idea)}
                    disabled={isSaved}
                    className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-600">
                  {idea.outline.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default ResultsList;
