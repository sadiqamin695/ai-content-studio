import { useState } from 'react';
import GeneratorSettingsForm from './components/GeneratorSettingsForm';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastSettings, setLastSettings] = useState(null);

  const handleGenerate = async (settings) => {
    setIsLoading(true);
    setLastSettings(settings);

    // Placeholder until AI service is connected
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              ContentCraft AI
            </p>
            <h1 className="text-xl font-semibold text-slate-900">
              Blog Generator
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <GeneratorSettingsForm onSubmit={handleGenerate} isLoading={isLoading} />

        {lastSettings && !isLoading && (
          <section
            className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-600"
            aria-live="polite"
          >
            <p className="font-medium text-slate-900">Settings captured</p>
            <p className="mt-2">
              AI generation will use these settings once the API is connected.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-50 p-4 text-xs text-slate-700">
              {JSON.stringify(lastSettings, null, 2)}
            </pre>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
