import React from 'react';

interface CompareBarProps {
  count: number;
  onOpenModal: () => void;
  onClear: () => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({ count, onOpenModal, onClear }) => {
  if (count === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-3xl rounded-md bg-dark-surface-container-highest border border-dark-primary px-5 py-3.5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-dark-primary" aria-hidden="true">
            compare_arrows
          </span>
          <span className="font-label text-label-lg text-pure-white">
            {count} car{count === 1 ? '' : 's'} selected to compare
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenModal}
            className="px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-md hover:bg-dark-primary-container transition-colors whitespace-nowrap cursor-pointer"
          >
            Compare Now
          </button>
          <button
            type="button"
            onClick={onClear}
            className="px-3 py-2 rounded border border-dark-outline-variant text-dark-on-surface-variant font-label text-label-md hover:text-pure-white whitespace-nowrap cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};
