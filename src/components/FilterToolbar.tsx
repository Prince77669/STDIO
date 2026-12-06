import React from 'react';

export type PriceRangeFilter = 'all' | 'under-50' | '50-200' | 'above-200';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface FilterToolbarProps {
  totalCount: number;
  wishlistOnly: boolean;
  brand: string;
  price: PriceRangeFilter;
  fuel: string;
  transmission: string;
  sort: SortOption;
  brands: string[];
  hasActiveFilters: boolean;
  onBrandChange: (val: string) => void;
  onPriceChange: (val: PriceRangeFilter) => void;
  onFuelChange: (val: string) => void;
  onTransmissionChange: (val: string) => void;
  onSortChange: (val: SortOption) => void;
  onResetFilters: () => void;
  onExitWishlistOnly: () => void;
}

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  totalCount,
  wishlistOnly,
  brand,
  price,
  fuel,
  transmission,
  sort,
  brands,
  hasActiveFilters,
  onBrandChange,
  onPriceChange,
  onFuelChange,
  onTransmissionChange,
  onSortChange,
  onResetFilters,
  onExitWishlistOnly,
}) => {
  return (
    <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-label text-label-lg text-pure-white">
            {wishlistOnly
              ? `Showing ${totalCount} saved vehicle${totalCount === 1 ? '' : 's'} in your Wishlist`
              : `Showing ${totalCount} certified vehicle${totalCount === 1 ? '' : 's'} ready for immediate reservation`}
          </p>
          {wishlistOnly && (
            <button
              type="button"
              onClick={onExitWishlistOnly}
              className="text-label-md text-dark-primary hover:underline cursor-pointer"
            >
              Show All Inventory
            </button>
          )}
          {hasActiveFilters && !wishlistOnly && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-label-md text-dark-primary hover:underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
            aria-label="Filter by Brand"
            className="rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md px-3 py-1.5 focus:border-dark-primary focus:outline-none focus:ring-0"
          >
            <option value="all">Brand: All</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={price}
            onChange={(e) => onPriceChange(e.target.value as PriceRangeFilter)}
            aria-label="Filter by Price"
            className="rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md px-3 py-1.5 focus:border-dark-primary focus:outline-none focus:ring-0"
          >
            <option value="all">Price: Any</option>
            <option value="under-50">Under ₹50 Lakh</option>
            <option value="50-200">₹50 Lakh – ₹2 Crore</option>
            <option value="above-200">Above ₹2 Crore</option>
          </select>

          <select
            value={fuel}
            onChange={(e) => onFuelChange(e.target.value)}
            aria-label="Filter by Fuel"
            className="rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md px-3 py-1.5 focus:border-dark-primary focus:outline-none focus:ring-0"
          >
            <option value="all">Fuel: All</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            value={transmission}
            onChange={(e) => onTransmissionChange(e.target.value)}
            aria-label="Filter by Transmission"
            className="rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-md px-3 py-1.5 focus:border-dark-primary focus:outline-none focus:ring-0"
          >
            <option value="all">Transmission: All</option>
            <option value="Automatic">Automatic</option>
            <option value="DCT">DCT / Dual-Clutch</option>
            <option value="Direct">Electric Direct</option>
          </select>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort vehicles"
            className="rounded bg-dark-surface-container border border-dark-primary text-dark-primary font-label text-label-md px-3 py-1.5 focus:border-dark-primary focus:outline-none focus:ring-0"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
};
