import React from 'react';
import { JournalSummary } from '../types';
import { MoodIcon, ThemesIcon, AffirmationIcon } from './IconComponents';
import { SkeletonLoader } from './SkeletonLoader';

interface SummaryDisplayProps {
  summary: JournalSummary | null;
  isLoading: boolean;
}

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summary, isLoading }) => {
  if (isLoading) {
    return <SkeletonLoader />;
  }

  if (!summary) {
    return null;
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
        <div className="flex items-center mb-3">
          <MoodIcon className="h-7 w-7 text-amber-600" />
          <h3 className="ml-3 text-xl font-heading font-semibold text-stone-800">Your Mood</h3>
        </div>
        <p className="text-lg text-stone-700 pl-10">{summary.mood}</p>
      </div>

      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
        <div className="flex items-center mb-3">
          <ThemesIcon className="h-7 w-7 text-emerald-600" />
          <h3 className="ml-3 text-xl font-heading font-semibold text-stone-800">Key Themes</h3>
        </div>
        <ul className="list-disc list-inside space-y-2 pl-10">
          {summary.themes.map((theme, index) => (
            <li key={index} className="text-stone-700">{theme}</li>
          ))}
        </ul>
      </div>

      <div className="bg-emerald-50/50 border-l-4 border-emerald-500 p-6 rounded-r-lg">
        <div className="flex items-center mb-3">
          <AffirmationIcon className="h-7 w-7 text-emerald-600" />
          <h3 className="ml-3 text-xl font-heading font-semibold text-stone-800">Your Affirmation</h3>
        </div>
        <p className="text-lg font-medium text-emerald-900 italic pl-10">"{summary.affirmation}"</p>
      </div>
    </div>
  );
};

export default SummaryDisplay;