import React from 'react';
import { Car } from '../types/car';
import { CarImage } from './CarImage';

interface CarCardProps {
  car: Car;
  isWishlisted: boolean;
  isComparing: boolean;
  onViewDetails: (carId: string) => void;
  onToggleWishlist: (carId: string) => void;
  onToggleCompare: (carId: string) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  car,
  isWishlisted,
  isComparing,
  onViewDetails,
  onToggleWishlist,
  onToggleCompare,
}) => {
  const fullStars = Math.floor(car.rating);

  return (
    <article className="h-full rounded-md bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden flex flex-col hover:border-dark-primary transition-colors duration-200 group">
      {/* Large Car Image on Top */}
      <div className="relative aspect-[16/10] w-full bg-dark-surface-container-lowest overflow-hidden">
        <button
          type="button"
          onClick={() => onViewDetails(car.id)}
          aria-label={`View ${car.brand} ${car.model} details`}
          className="block w-full h-full cursor-pointer text-left"
        >
          <CarImage
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            fallbackLabel={`${car.brand} ${car.model}`}
          />
        </button>
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-obsidian/85 border border-dark-outline-variant font-label text-label-sm text-pure-white pointer-events-none">
          {car.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleCompare(car.id)}
          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
            isComparing
              ? 'bg-dark-primary text-dark-on-primary'
              : 'bg-obsidian/85 text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary'
          }`}
        >
          {isComparing ? '✓ Comparing' : '+ Compare'}
        </button>
      </div>

      {/* Card Body: Price DIRECTLY BELOW IMAGE, then Brand/Model, Rating, Specs */}
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        {/* Price Directly Below Image */}
        <div className="flex items-baseline flex-wrap gap-2">
          <span className="font-title text-title-lg text-dark-primary tabular-nums">{car.price}</span>
          <span className="font-body text-body-sm text-dark-outline line-through tabular-nums">
            {car.originalPrice}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm tabular-nums">
            {car.discount}
          </span>
        </div>

        {/* Company & Car Model Name */}
        <header>
          <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">{car.brand}</span>
          <h3 className="font-headline text-title-lg text-pure-white">
            <button
              type="button"
              onClick={() => onViewDetails(car.id)}
              className="hover:text-dark-primary transition-colors text-left cursor-pointer"
            >
              {car.brand} {car.model}
            </button>
          </h3>
        </header>

        {/* Star Rating & Customer Reviews */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center" aria-label={`${car.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="material-symbols-outlined text-body-md text-dark-primary"
                style={i < fullStars ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                star
              </span>
            ))}
          </div>
          <span className="font-label text-label-md text-pure-white tabular-nums">{car.rating.toFixed(1)}</span>
          <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
            ({car.reviews.toLocaleString('en-IN')} reviews)
          </span>
        </div>

        {/* 5 Key Specifications */}
        <dl className="grid grid-cols-2 gap-x-3 gap-y-2 pt-3 border-t border-dark-outline-variant text-body-sm mt-auto">
          <div className="col-span-2 flex items-center gap-1.5 text-dark-on-surface">
            <span className="material-symbols-outlined text-body-md text-dark-primary" aria-hidden="true">
              engineering
            </span>
            <dt className="sr-only">Engine</dt>
            <dd className="font-body text-body-sm text-dark-on-surface truncate">{car.engine}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-body-md text-dark-on-surface-variant" aria-hidden="true">
              local_gas_station
            </span>
            <dt className="sr-only">Fuel Type</dt>
            <dd className="font-body text-body-sm text-dark-on-surface-variant truncate">{car.fuel}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-body-md text-dark-on-surface-variant" aria-hidden="true">
              settings
            </span>
            <dt className="sr-only">Transmission</dt>
            <dd className="font-body text-body-sm text-dark-on-surface-variant truncate">{car.transmission}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-body-md text-dark-on-surface-variant" aria-hidden="true">
              speed
            </span>
            <dt className="sr-only">Mileage</dt>
            <dd className="font-mono text-body-sm text-dark-on-surface-variant tabular-nums truncate">{car.mileage}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-body-md text-dark-on-surface-variant" aria-hidden="true">
              airline_seat_recline_normal
            </span>
            <dt className="sr-only">Seating</dt>
            <dd className="font-body text-body-sm text-dark-on-surface-variant truncate">{car.seating}</dd>
          </div>
        </dl>
      </div>

      {/* Action Buttons */}
      <footer className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onViewDetails(car.id)}
          className="flex-1 py-2.5 px-4 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors duration-150 text-center whitespace-nowrap cursor-pointer"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={() => onToggleWishlist(car.id)}
          aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded border font-label text-label-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
            isWishlisted
              ? 'border-dark-primary bg-dark-secondary-container text-dark-primary'
              : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary'
          }`}
        >
          <span
            className="material-symbols-outlined text-title-md"
            style={isWishlisted ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            favorite
          </span>
          <span className="sr-only sm:not-sr-only">{isWishlisted ? 'Saved' : 'Wishlist'}</span>
        </button>
      </footer>
    </article>
  );
};
