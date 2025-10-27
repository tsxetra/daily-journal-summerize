import React from 'react';
import { PenIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-flex items-center justify-center bg-emerald-100 rounded-full p-3 mb-4">
        <PenIcon className="h-8 w-8 text-emerald-700" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-heading font-bold text-stone-900 tracking-tight">
        Daily Journal Summarizer
      </h1>
      <p className="mt-2 text-md sm:text-lg text-stone-700 max-w-xl mx-auto">
        Let AI uncover the patterns in your thoughts. Paste your journal entry to receive an instant summary of your mood, key themes, and a personalized affirmation.
      </p>
    </header>
  );
};