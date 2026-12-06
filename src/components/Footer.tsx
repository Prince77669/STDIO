import React from 'react';

interface FooterProps {
  isDetailView: boolean;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onOpenCompare: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  isDetailView,
  onNavigateHome,
  onNavigateCatalog,
  onOpenCompare,
}) => {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-display text-title-lg text-pure-white">CAR BAZAAR</span>
          <p className="font-body text-body-sm text-dark-on-surface-variant text-balance">
            {isDetailView
              ? 'Premium Car Marketplace — Certified Luxury, Sports, Electric & SUVs.'
              : 'Online Car Marketplace — Luxury, Sports, Electric & SUVs.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 font-label text-label-md text-dark-on-surface-variant">
          <button type="button" onClick={onNavigateHome} className="hover:text-dark-primary transition-colors cursor-pointer">
            Home
          </button>
          <button type="button" onClick={onNavigateCatalog} className="hover:text-dark-primary transition-colors cursor-pointer">
            {isDetailView ? 'Showroom' : 'All Cars'}
          </button>
          <button type="button" onClick={onOpenCompare} className="hover:text-dark-primary transition-colors cursor-pointer">
            Compare
          </button>
          <span className="text-dark-outline">
            {isDetailView ? '© 2026 CAR BAZAAR Motors' : '© 2026 CAR BAZAAR'}
          </span>
        </div>
      </div>
    </footer>
  );
};
