import React from 'react';
import { HERO_SHOWROOM_IMAGE } from '../data/cars';
import { CarImage } from './CarImage';

interface HeroBannerProps {
  onBrowseAll: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onBrowseAll }) => {
  return (
    <section className="relative overflow-hidden bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="absolute inset-0">
        <CarImage
          src={HERO_SHOWROOM_IMAGE}
          alt="CAR BAZAAR featured vehicles"
          className="w-full h-full object-cover object-center opacity-40"
          fallbackLabel="CAR BAZAAR Showroom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
            CAR BAZAAR — Find Your Next Car
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Compare prices, specs, and reserve online.
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseAll}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors shrink-0 whitespace-nowrap cursor-pointer"
        >
          <span>Browse All Cars</span>
        </button>
      </div>
    </section>
  );
};
