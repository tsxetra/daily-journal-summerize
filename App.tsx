import React, { useState, useCallback } from 'react';
import { JournalSummary } from './types';
import { summarizeJournal } from './services/geminiService';
import JournalInput from './components/JournalInput';
import SummaryDisplay from './components/SummaryDisplay';
import { Header } from './components/Header';
import { ErrorDisplay } from './components/ErrorDisplay';

const App: React.FC = () => {
  const [journalText, setJournalText] = useState<string>('');
  const [summary, setSummary] = useState<JournalSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!journalText.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setSummary(null);

    try {
      const result = await summarizeJournal(journalText);
      setSummary(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [journalText, isLoading]);

  return (
    <div className="min-h-screen bg-stone-100 font-body text-stone-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl mx-auto">
        <Header />
        <main className="mt-8">
          <JournalInput
            journalText={journalText}
            setJournalText={setJournalText}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          {error && <ErrorDisplay message={error} />}
          <SummaryDisplay summary={summary} isLoading={isLoading} />
        </main>
      </div>
    </div>
  );
};

export default App;