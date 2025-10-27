import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="mt-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg" role="alert">
      <strong className="font-bold">An error occurred: </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  );
};