function FavoritesList({ favorites, onRemove }) {
  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      aria-labelledby="favorites-heading"
    >
      <div className="mb-4">
        <h2 id="favorites-heading" className="text-lg font-semibold text-slate-900">
          Favorites
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Saved ideas stay in this browser after you refresh.
        </p>
      </div>

      {favorites.length === 0 ? (
        <p className="text-sm text-slate-500">No saved ideas yet.</p>
      ) : (
        <ul className="space-y-4">
          {favorites.map((idea) => (
            <li
              key={idea.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900">{idea.title}</h3>
                <button
                  type="button"
                  onClick={() => onRemove(idea.id)}
                  className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Remove
                </button>
              </div>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-600">
                {idea.outline.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default FavoritesList;
