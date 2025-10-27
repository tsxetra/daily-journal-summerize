import React from 'react';

const SkeletonLine: React.FC<{ width: string }> = ({ width }) => (
  <div className={`h-4 bg-stone-200 rounded-md ${width}`}></div>
);

export const SkeletonLoader: React.FC = () => {
  return (
    <div className="mt-8 space-y-6 animate-pulse">
      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
        <div className="flex items-center mb-4">
          <div className="h-7 w-7 bg-stone-200 rounded-md"></div>
          <div className="ml-3 h-6 w-32 bg-stone-200 rounded-md"></div>
        </div>
        <div className="pl-10 space-y-2">
          <SkeletonLine width="w-3/4" />
        </div>
      </div>
      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
        <div className="flex items-center mb-4">
          <div className="h-7 w-7 bg-stone-200 rounded-md"></div>
          <div className="ml-3 h-6 w-40 bg-stone-200 rounded-md"></div>
        </div>
        <div className="pl-10 space-y-3">
          <SkeletonLine width="w-full" />
          <SkeletonLine width="w-5/6" />
          <SkeletonLine width="w-4/6" />
        </div>
      </div>
      <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
        <div className="flex items-center mb-4">
          <div className="h-7 w-7 bg-stone-200 rounded-md"></div>
          <div className="ml-3 h-6 w-48 bg-stone-200 rounded-md"></div>
        </div>
        <div className="pl-10 space-y-2">
          <SkeletonLine width="w-full" />
        </div>
      </div>
    </div>
  );
};