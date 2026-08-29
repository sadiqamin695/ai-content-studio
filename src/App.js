import { useEffect, useState } from 'react';
import FavoritesList from './components/FavoritesList';
import ResultsList from './components/ResultsList';
import SettingsForm from './components/SettingsForm';
import { loadFavorites, persistFavorites } from './utils/favoritesStorage';
import { generateIdeas } from './utils/generateIdeas';

function App() {
  const [ideas, setIdeas] = useState([]);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  useEffect(() => {
    persistFavorites(favorites);
  }, [favorites]);

  const handleGenerate = async (settings) => {
    setIsLoading(true);
    setError(null);

    try {
      const nextIdeas = await generateIdeas(settings);
      setIdeas(Array.isArray(nextIdeas) ? nextIdeas : []);
      setHasGenerated(true);
    } catch {
      setError('Could not generate ideas. Please try again.');
      setIdeas([]);
      setHasGenerated(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = (idea) => {
    setFavorites((current) => {
      if (current.some((saved) => saved.id === idea.id)) {
        return current;
      }
      return [idea, ...current];
    });
  };

  const handleRemove = (id) => {
    setFavorites((current) => current.filter((idea) => idea.id !== id));
  };

  const savedIds = favorites.map((idea) => idea.id);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            ContentCraft AI
          </p>
          <h1 className="text-xl font-semibold text-slate-900">Blog Idea Generator</h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <SettingsForm onSubmit={handleGenerate} isLoading={isLoading} />

        <div className="grid gap-6 lg:grid-cols-2">
          <ResultsList
            ideas={ideas}
            savedIds={savedIds}
            onSave={handleSave}
            isLoading={isLoading}
            error={error}
            hasGenerated={hasGenerated}
          />
          <FavoritesList favorites={favorites} onRemove={handleRemove} />
        </div>
      </main>
    </div>
  );
}

export default App;
