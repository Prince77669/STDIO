import React from 'react';
import { getCarById } from '../data/cars';
import { Car } from '../types/car';
import { CarImage } from './CarImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemoveWishlist: (carId: string) => void;
  onViewCar: (carId: string) => void;
  onFilterCatalogByWishlist: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onViewCar,
  onFilterCatalogByWishlist,
}) => {
  if (!isOpen) return null;

  const savedCars = wishlistIds
    .map((id) => getCarById(id))
    .filter((car): car is Car => Boolean(car));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md h-full bg-dark-surface-container-low border-l border-dark-outline-variant flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
          <div className="flex items-center gap-2.5">
            <span
              className="material-symbols-outlined text-title-lg text-dark-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
            <h2 className="font-headline text-title-lg text-pure-white">Saved Wishlist ({savedCars.length})</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {savedCars.length === 0 ? (
            <div className="py-14 px-4 rounded-md bg-dark-surface-container border border-dark-outline-variant text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-display-md text-dark-outline" aria-hidden="true">
                favorite_border
              </span>
              <h3 className="font-headline text-title-lg text-pure-white">No Saved Cars Yet</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs">
                Tap the heart icon on any vehicle card or detail page to shortlist your favorites here.
              </p>
            </div>
          ) : (
            savedCars.map((car) => (
              <div
                key={car.id}
                className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-3.5 flex gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewCar(car.id);
                  }}
                  className="w-24 h-16 rounded overflow-hidden bg-dark-surface-container-lowest shrink-0 cursor-pointer"
                >
                  <CarImage
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover"
                    fallbackLabel={car.model}
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onViewCar(car.id);
                      }}
                      className="font-headline text-title-md text-pure-white hover:text-dark-primary text-left truncate cursor-pointer"
                    >
                      {car.brand} {car.model}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveWishlist(car.id)}
                      aria-label={`Remove ${car.brand} ${car.model} from wishlist`}
                      className="text-dark-outline hover:text-dark-error text-body-sm shrink-0 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <span className="font-title text-title-sm text-dark-primary tabular-nums">{car.price}</span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                    {car.engine} • {car.fuel}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {savedCars.length > 0 && (
          <div className="p-5 bg-dark-surface-container-lowest border-t border-dark-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onFilterCatalogByWishlist();
              }}
              className="w-full py-2.5 px-4 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
            >
              Show Saved Cars in Marketplace
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
