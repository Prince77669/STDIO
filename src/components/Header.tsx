import React, { useState } from 'react';
import { UserSession } from '../types/car';

export type CategoryFilter = 'all' | 'Luxury' | 'Sports' | 'Electric' | 'SUV';

interface HeaderProps {
  isDetailView: boolean;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  activeCategory: CategoryFilter;
  wishlistOnly: boolean;
  onSelectCategory: (cat: CategoryFilter) => void;
  onNavigateHome: () => void;
  wishlistCount: number;
  cartCount: number;
  compareCount: number;
  user: UserSession | null;
  onOpenAuth: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenCompare: () => void;
}

const CATEGORIES: { label: string; value: CategoryFilter }[] = [
  { label: 'All Cars', value: 'all' },
  { label: 'Luxury Cars', value: 'Luxury' },
  { label: 'Sports Cars', value: 'Sports' },
  { label: 'Electric Cars', value: 'Electric' },
  { label: 'SUVs', value: 'SUV' },
];

export const Header: React.FC<HeaderProps> = ({
  isDetailView,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  activeCategory,
  wishlistOnly,
  onSelectCategory,
  onNavigateHome,
  wishlistCount,
  cartCount,
  compareCount,
  user,
  onOpenAuth,
  onOpenWishlist,
  onOpenCart,
  onOpenCompare,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const handleCategoryClick = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Primary Row: Logo, Search, Login, Wishlist, Cart */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-dark-primary text-dark-on-primary">
              <span
                className="material-symbols-outlined text-title-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                directions_car
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-title-lg text-pure-white tracking-tight whitespace-nowrap">
                CAR BAZAAR
              </span>
              <span className="font-label text-label-sm text-dark-primary uppercase hidden sm:inline whitespace-nowrap">
                {isDetailView ? 'Showroom' : 'Direct Marketplace'}
              </span>
            </div>
          </button>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleFormSubmit}
            role="search"
            className="hidden md:flex items-center flex-1 max-w-xl rounded bg-dark-surface-container border border-dark-outline-variant focus-within:border-dark-primary overflow-hidden transition-colors duration-150"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search CAR BAZAAR inventory"
              placeholder="Search Lamborghini, BMW M5, SUVs, Electric..."
              className="flex-1 bg-transparent border-none px-4 py-2 text-body-md text-pure-white placeholder-dark-outline focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="px-4 py-2 bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container transition-colors duration-150 flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
            </button>
          </form>

          {/* Right Actions: Login, Wishlist, Cart, Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-md hover:border-dark-primary hover:text-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span>{user ? user.name.split(' ')[0] : isDetailView ? 'Login / Sign Up' : 'Login'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="View saved wishlist"
              className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                wishlistOnly && !isDetailView
                  ? 'border-dark-primary bg-dark-secondary-container text-dark-primary'
                  : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md text-dark-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="hidden lg:inline font-label text-label-md">Wishlist</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm tabular-nums"
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="View booking cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">
                shopping_cart
              </span>
              <span className="hidden lg:inline font-label text-label-md">Cart</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Row */}
        <div className="pb-3 md:hidden">
          <form
            onSubmit={handleFormSubmit}
            role="search"
            className="flex items-center w-full rounded bg-dark-surface-container border border-dark-outline-variant focus-within:border-dark-primary overflow-hidden"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search cars"
              placeholder="Search brand, model, or fuel..."
              className="flex-1 bg-transparent border-none px-3.5 py-2 text-body-md text-pure-white placeholder-dark-outline focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              aria-label="Search"
              className="px-3.5 py-2 bg-dark-primary text-dark-on-primary flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
            </button>
          </form>
        </div>

        {/* Desktop Category Navigation Bar */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center justify-between border-t border-dark-outline-variant py-2"
        >
          <ul className="flex items-center gap-6">
            {isDetailView && (
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="font-label text-label-md text-dark-on-surface-variant hover:text-pure-white pb-1 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Home
                </button>
              </li>
            )}
            {CATEGORIES.map((cat) => {
              const isActive = !isDetailView && !wishlistOnly && activeCategory === cat.value;
              return (
                <li key={cat.value}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.value)}
                    className={`font-label text-label-md pb-1 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-dark-primary border-b-2 border-dark-primary'
                        : 'text-dark-on-surface-variant hover:text-pure-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={onOpenCompare}
                className="font-label text-label-md text-dark-on-surface-variant hover:text-dark-primary pb-1 transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <span>Compare Cars</span>
                <span className="font-mono text-label-sm text-dark-primary tabular-nums">({compareCount})</span>
              </button>
            </li>
          </ul>
          <span className="font-label text-label-sm text-dark-on-surface-variant whitespace-nowrap">
            {isDetailView ? 'Pan-India Concierge Delivery' : 'Verified Pricing • Instant Booking'}
          </span>
        </nav>

        {/* Mobile Collapsible Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-dark-outline-variant py-3">
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = !isDetailView && !wishlistOnly && activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleCategoryClick(cat.value)}
                    className={`px-3 py-2 rounded bg-dark-surface-container text-left text-label-md cursor-pointer ${
                      isActive ? 'text-dark-primary border border-dark-primary' : 'text-dark-on-surface'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onOpenCompare();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded bg-dark-surface-container text-left text-label-md text-dark-on-surface cursor-pointer"
              >
                Compare Cars ({compareCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="col-span-2 px-3 py-2 rounded bg-dark-surface-container text-left text-label-md text-dark-primary cursor-pointer"
              >
                {user ? `Account: ${user.name}` : 'Login / Sign Up'}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
