/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CarCard } from './components/CarCard';
import { CarDetailPage } from './components/CarDetailPage';
import { CartDrawer } from './components/CartDrawer';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import { FilterToolbar, PriceRangeFilter, SortOption } from './components/FilterToolbar';
import { Footer } from './components/Footer';
import { CategoryFilter, Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CARS, getCarById } from './data/cars';
import { Car, CartReservationItem, TestDriveBooking, UserSession } from './types/car';

const STORAGE_KEYS = {
  wishlist: 'cb_wishlist',
  compare: 'cb_compare',
  cart: 'cb_cart',
  bookings: 'cb_bookings',
  user: 'cb_user',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getCarIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/car/')) {
    const id = decodeURIComponent(hash.slice('#/car/'.length));
    return getCarById(id) ? id : null;
  }
  return null;
}

function getBookingTokenLakhs(car: Car): number {
  if (car.priceVal >= 200) return 5;
  if (car.priceVal >= 50) return 1;
  return 0.25;
}

export default function App() {
  const [selectedCarId, setSelectedCarId] = useState<string | null>(() => getCarIdFromHash());

  // Catalog Filters
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [fuelFilter, setFuelFilter] = useState<string>('all');
  const [transmissionFilter, setTransmissionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [wishlistOnly, setWishlistOnly] = useState<boolean>(false);

  // Persisted State
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [compareIds, setCompareIds] = useState<string[]>(() => readStorage(STORAGE_KEYS.compare, []));
  const [cart, setCart] = useState<CartReservationItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [bookings, setBookings] = useState<TestDriveBooking[]>(() => readStorage(STORAGE_KEYS.bookings, []));
  const [user, setUser] = useState<UserSession | null>(() => readStorage(STORAGE_KEYS.user, null));

  // Modals & Drawers
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedCarId(getCarIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // Ignore storage errors
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const navigateToCar = (carId: string) => {
    window.location.hash = `#/car/${encodeURIComponent(carId)}`;
    setSelectedCarId(carId);
  };

  const navigateHome = () => {
    if (window.location.hash) {
      window.location.hash = '#/';
    }
    setSelectedCarId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    if (selectedCarId) {
      navigateHome();
      setTimeout(() => {
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    setWishlistOnly(false);
    if (selectedCarId) {
      navigateHome();
    }
    setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (!selectedCarId && q.trim().length > 0 && wishlistOnly) {
      setWishlistOnly(false);
    }
  };

  const handleSearchSubmit = () => {
    if (selectedCarId) {
      navigateHome();
    }
    setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setBrandFilter('all');
    setPriceFilter('all');
    setFuelFilter('all');
    setTransmissionFilter('all');
    setSearchQuery('');
    setSortOption('featured');
    setWishlistOnly(false);
  };

  const toggleWishlist = (carId: string) => {
    setWishlist((prev) => (prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]));
  };

  const toggleCompare = (carId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(carId)) {
        return prev.filter((id) => id !== carId);
      }
      const next = [...prev, carId];
      if (next.length > 3) {
        next.shift();
      }
      return next;
    });
  };

  const handleReserveInCart = (carId: string, variantIndex: number, colorIndex: number) => {
    const car = getCarById(carId);
    if (!car) return;
    const tokenLakhs = getBookingTokenLakhs(car);
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.carId === carId);
      const updatedItem: CartReservationItem = {
        carId,
        variantIndex,
        colorIndex,
        bookingTokenLakhs: tokenLakhs,
        addedAt: new Date().toISOString(),
      };
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = updatedItem;
        return copy;
      }
      return [...prev, updatedItem];
    });
  };

  const handleBookTestDrive = (car: Car, variantIndex: number, colorIndex: number) => {
    const variant = car.variants[variantIndex] || car.variants[0];
    const color = car.colors[colorIndex] || car.colors[0];
    const newBooking: TestDriveBooking = {
      id: `td-${Date.now()}`,
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      variantName: variant.name,
      colorName: color.name,
      preferredDate: 'Next Available Slot (Within 24 hrs)',
      city: user?.city || 'Mumbai',
      phone: 'Concierge Callback Confirmed',
      type: 'test-drive',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleContactDealer = (car: Car, variantIndex: number, colorIndex: number) => {
    const variant = car.variants[variantIndex] || car.variants[0];
    const color = car.colors[colorIndex] || car.colors[0];
    const newBooking: TestDriveBooking = {
      id: `dq-${Date.now()}`,
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      variantName: variant.name,
      colorName: color.name,
      preferredDate: 'Direct Showroom Desk',
      city: user?.city || 'Mumbai',
      phone: 'Quote Dispatched',
      type: 'dealer-quote',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleConfirmCartReservation = (details: { name: string; phone: string; city: string }) => {
    const newBookings: TestDriveBooking[] = cart
      .map((item, idx): TestDriveBooking | null => {
        const car = getCarById(item.carId);
        if (!car) return null;
        const variant = car.variants[item.variantIndex] || car.variants[0];
        const color = car.colors[item.colorIndex] || car.colors[0];
        return {
          id: `res-${Date.now()}-${idx}`,
          carId: car.id,
          carName: `${car.brand} ${car.model}`,
          variantName: variant.name,
          colorName: color.name,
          preferredDate: `Reserved by ${details.name}`,
          city: details.city,
          phone: details.phone,
          type: 'reservation',
          createdAt: new Date().toISOString(),
        };
      })
      .filter((entry): entry is TestDriveBooking => entry !== null);

    setBookings((prev) => [...newBookings, ...prev]);
    setCart([]);
  };

  const uniqueBrands = useMemo(() => {
    return Array.from(new Set(CARS.map((c) => c.brand))).sort();
  }, []);

  const filteredCars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = CARS.filter((car) => {
      if (wishlistOnly && !wishlist.includes(car.id)) return false;
      if (!wishlistOnly && activeCategory !== 'all' && car.category !== activeCategory) return false;
      if (brandFilter !== 'all' && car.brand !== brandFilter) return false;
      if (priceFilter === 'under-50' && !(car.priceVal < 50)) return false;
      if (priceFilter === '50-200' && !(car.priceVal >= 50 && car.priceVal <= 200)) return false;
      if (priceFilter === 'above-200' && !(car.priceVal > 200)) return false;
      if (fuelFilter !== 'all' && !car.fuel.toLowerCase().includes(fuelFilter.toLowerCase())) return false;

      if (transmissionFilter !== 'all') {
        const trans = car.transmission.toLowerCase();
        if (transmissionFilter === 'DCT' && !trans.includes('dct') && !trans.includes('dual-clutch') && !trans.includes('pdk')) {
          return false;
        }
        if (transmissionFilter === 'Direct' && !trans.includes('direct')) {
          return false;
        }
        if (
          transmissionFilter === 'Automatic' &&
          !trans.includes('automatic') &&
          !trans.includes('steptronic') &&
          !trans.includes('tiptronic')
        ) {
          return false;
        }
      }

      if (q) {
        const haystack = `${car.brand} ${car.model} ${car.category} ${car.fuel} ${car.engine} ${car.cardDesc}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortOption === 'price-asc') {
      return [...list].sort((a, b) => a.priceVal - b.priceVal);
    }
    if (sortOption === 'price-desc') {
      return [...list].sort((a, b) => b.priceVal - a.priceVal);
    }
    if (sortOption === 'rating-desc') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [
    wishlistOnly,
    wishlist,
    activeCategory,
    brandFilter,
    priceFilter,
    fuelFilter,
    transmissionFilter,
    searchQuery,
    sortOption,
  ]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    brandFilter !== 'all' ||
    priceFilter !== 'all' ||
    fuelFilter !== 'all' ||
    transmissionFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const selectedCar = selectedCarId ? getCarById(selectedCarId) : undefined;
  const compareCars = useMemo(
    () => compareIds.map((id) => getCarById(id)).filter((c): c is Car => Boolean(c)),
    [compareIds]
  );

  const isDetailView = Boolean(selectedCar);

  return (
    <div className={`min-h-screen flex flex-col bg-dark-surface text-dark-on-surface ${compareIds.length > 0 ? 'pb-20' : ''}`}>
      <Header
        isDetailView={isDetailView}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        activeCategory={activeCategory}
        wishlistOnly={wishlistOnly}
        onSelectCategory={handleSelectCategory}
        onNavigateHome={navigateHome}
        wishlistCount={wishlist.length}
        cartCount={cart.length}
        compareCount={compareIds.length}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
      />

      {selectedCar ? (
        <CarDetailPage
          car={selectedCar}
          isWishlisted={wishlist.includes(selectedCar.id)}
          isComparing={compareIds.includes(selectedCar.id)}
          isInCart={cart.some((item) => item.carId === selectedCar.id)}
          onBackToCatalog={navigateHome}
          onSelectCar={navigateToCar}
          onToggleWishlist={toggleWishlist}
          onToggleCompare={toggleCompare}
          onReserveInCart={handleReserveInCart}
          onBookTestDrive={handleBookTestDrive}
          onContactDealer={handleContactDealer}
        />
      ) : (
        <>
          <HeroBanner onBrowseAll={scrollToCatalog} />

          <main id="catalog" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
            <FilterToolbar
              totalCount={filteredCars.length}
              wishlistOnly={wishlistOnly}
              brand={brandFilter}
              price={priceFilter}
              fuel={fuelFilter}
              transmission={transmissionFilter}
              sort={sortOption}
              brands={uniqueBrands}
              hasActiveFilters={hasActiveFilters}
              onBrandChange={setBrandFilter}
              onPriceChange={setPriceFilter}
              onFuelChange={setFuelFilter}
              onTransmissionChange={setTransmissionFilter}
              onSortChange={setSortOption}
              onResetFilters={handleResetFilters}
              onExitWishlistOnly={() => setWishlistOnly(false)}
            />

            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCars.map((car) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    isWishlisted={wishlist.includes(car.id)}
                    isComparing={compareIds.includes(car.id)}
                    onViewDetails={navigateToCar}
                    onToggleWishlist={toggleWishlist}
                    onToggleCompare={toggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-12 text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-dark-primary" aria-hidden="true">
                  search_off
                </span>
                <h2 className="font-headline text-headline-md text-pure-white">No matching vehicles found</h2>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
                  Try clearing one or more filters or searching for a different brand, model, or fuel type.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>
        </>
      )}

      <Footer
        isDetailView={isDetailView}
        onNavigateHome={navigateHome}
        onNavigateCatalog={scrollToCatalog}
        onOpenCompare={() => setIsCompareOpen(true)}
      />

      <CompareBar
        count={compareIds.length}
        onOpenModal={() => setIsCompareOpen(true)}
        onClear={() => setCompareIds([])}
      />

      <CompareModal
        isOpen={isCompareOpen}
        cars={compareCars}
        onClose={() => setIsCompareOpen(false)}
        onRemoveCar={(carId) => setCompareIds((prev) => prev.filter((id) => id !== carId))}
        onViewCar={navigateToCar}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cart}
        bookings={bookings}
        user={user}
        onClose={() => setIsCartOpen(false)}
        onRemoveCartItem={(carId) => setCart((prev) => prev.filter((item) => item.carId !== carId))}
        onViewCar={navigateToCar}
        onConfirmReservation={handleConfirmCartReservation}
        onRemoveBooking={(bookingId) => setBookings((prev) => prev.filter((b) => b.id !== bookingId))}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        wishlistIds={wishlist}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveWishlist={(carId) => setWishlist((prev) => prev.filter((id) => id !== carId))}
        onViewCar={navigateToCar}
        onFilterCatalogByWishlist={() => {
          setWishlistOnly(true);
          if (selectedCarId) {
            navigateHome();
          }
          setTimeout(() => {
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        user={user}
        wishlistCount={wishlist.length}
        cartCount={cart.length}
        bookingsCount={bookings.length}
        onClose={() => setIsAuthOpen(false)}
        onLogin={setUser}
        onLogout={() => setUser(null)}
      />
    </div>
  );
}
