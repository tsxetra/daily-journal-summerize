import React from 'react';
import { Loader } from './Loader';

interface JournalInputProps {
  journalText: string;
  setJournalText: (text: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const JournalInput: React.FC<JournalInputProps> = ({ journalText, setJournalText, onSubmit, isLoading }) => {
  return (
    <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
      <label htmlFor="journal-entry" className="block text-lg font-heading font-semibold text-stone-800 mb-2">
        Your Journal Entry
      </label>
      <textarea
        id="journal-entry"
        value={journalText}
        onChange={(e) => setJournalText(e.target.value)}
        placeholder="Begin writing, or paste your entry here. Your reflections are safe."
        className="w-full h-48 p-4 bg-white border border-stone-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-y"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !journalText.trim()}
        className="mt-4 w-full flex justify-center items-center bg-emerald-800 text-stone-100 font-semibold py-3 px-4 rounded-lg hover:bg-emerald-900 disabled:bg-stone-400 disabled:cursor-not-allowed transition-colors duration-300"
      >
        {isLoading ? (
          <>
            <Loader />
            Analyzing...
          </>
        ) : (
          'Summarize My Entry'
        )}
      </button>
    </div>
  );
};

export default JournalInput;