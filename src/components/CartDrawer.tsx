import React, { useEffect, useState } from 'react';
import { formatINR, getCarById } from '../data/cars';
import { CartReservationItem, TestDriveBooking, UserSession } from '../types/car';
import { CarImage } from './CarImage';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartReservationItem[];
  bookings: TestDriveBooking[];
  user: UserSession | null;
  onClose: () => void;
  onRemoveCartItem: (carId: string) => void;
  onViewCar: (carId: string) => void;
  onConfirmReservation: (details: { name: string; phone: string; city: string }) => void;
  onRemoveBooking: (bookingId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  bookings,
  user,
  onClose,
  onRemoveCartItem,
  onViewCar,
  onConfirmReservation,
  onRemoveBooking,
}) => {
  const [activeTab, setActiveTab] = useState<'cart' | 'bookings'>('cart');
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(user?.city ?? 'Mumbai');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedMsg, setConfirmedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user?.name && !fullName) setFullName(user.name);
    if (user?.city && !city) setCity(user.city);
  }, [user, fullName, city]);

  useEffect(() => {
    if (isOpen) {
      setFormError(null);
      if (cartItems.length === 0 && bookings.length > 0 && !confirmedMsg) {
        setActiveTab('bookings');
      } else if (cartItems.length > 0) {
        setActiveTab('cart');
        setConfirmedMsg(null);
      }
    }
  }, [isOpen, cartItems.length, bookings.length, confirmedMsg]);

  if (!isOpen) return null;

  const resolvedItems = cartItems
    .map((item) => {
      const car = getCarById(item.carId);
      if (!car) return null;
      const variant = car.variants[item.variantIndex] || car.variants[car.defaultVariantIndex] || car.variants[0];
      const color = car.colors[item.colorIndex] || car.colors[0];
      return { item, car, variant, color };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const totalTokenINR = resolvedItems.reduce((sum, entry) => sum + entry.item.bookingTokenLakhs * 100000, 0);

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim()) {
      setFormError('Please enter your name, phone number, and preferred showroom city.');
      return;
    }
    setFormError(null);
    onConfirmReservation({
      name: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
    });
    setConfirmedMsg(
      `Priority reservation confirmed for ${resolvedItems.length} vehicle${resolvedItems.length === 1 ? '' : 's'} in ${city.trim()}. Our showroom specialist will reach out to ${phone.trim()} shortly.`
    );
    setActiveTab('bookings');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Booking Cart and Reservations"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-lg h-full bg-dark-surface-container-low border-l border-dark-outline-variant flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-title-lg text-dark-primary" aria-hidden="true">
              shopping_cart
            </span>
            <h2 className="font-headline text-title-lg text-pure-white">Booking Cart &amp; Concierge</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking cart"
            className="w-9 h-9 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-dark-outline-variant bg-dark-surface-container">
          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className={`py-3 font-label text-label-md transition-colors cursor-pointer ${
              activeTab === 'cart'
                ? 'text-dark-primary border-b-2 border-dark-primary bg-dark-surface-container-low'
                : 'text-dark-on-surface-variant hover:text-pure-white'
            }`}
          >
            Reservation Cart ({resolvedItems.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`py-3 font-label text-label-md transition-colors cursor-pointer ${
              activeTab === 'bookings'
                ? 'text-dark-primary border-b-2 border-dark-primary bg-dark-surface-container-low'
                : 'text-dark-on-surface-variant hover:text-pure-white'
            }`}
          >
            Requests &amp; Drives ({bookings.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {confirmedMsg && (
            <div
              role="status"
              className="p-4 rounded bg-dark-secondary-container border border-dark-primary text-dark-on-secondary-container font-body text-body-sm"
            >
              {confirmedMsg}
            </div>
          )}

          {activeTab === 'cart' ? (
            resolvedItems.length === 0 ? (
              <div className="py-14 px-4 rounded-md bg-dark-surface-container border border-dark-outline-variant text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-dark-outline" aria-hidden="true">
                  directions_car
                </span>
                <h3 className="font-headline text-title-lg text-pure-white">Your Reservation Cart is Empty</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs">
                  Select a variant and exterior shade on any vehicle page to lock a refundable priority booking token.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-3">
                  {resolvedItems.map(({ item, car, variant, color }) => (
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
                            onClick={() => onRemoveCartItem(car.id)}
                            aria-label={`Remove ${car.brand} ${car.model} from cart`}
                            className="text-dark-outline hover:text-dark-error text-body-sm shrink-0 cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                        <span className="font-body text-body-sm text-dark-on-surface-variant">
                          {variant.name} • {variant.price}
                        </span>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-dark-on-surface">
                            <span
                              className="w-3 h-3 rounded-full border border-dark-outline-variant inline-block"
                              style={{ backgroundColor: color.hex }}
                            />
                            {color.name}
                          </span>
                          <span className="font-label text-label-sm text-dark-primary tabular-nums">
                            Token: {formatINR(item.bookingTokenLakhs * 100000)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary + Checkout Form */}
                <form
                  onSubmit={handleReserveSubmit}
                  className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4 flex flex-col gap-3.5"
                >
                  <div className="flex items-center justify-between border-b border-dark-outline-variant pb-3">
                    <span className="font-label text-label-md text-dark-on-surface-variant">
                      Refundable Booking Token Total
                    </span>
                    <span className="font-title text-title-lg text-dark-primary tabular-nums">
                      {formatINR(totalTokenINR)}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-dark-on-surface-variant">Full Name</span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 text-body-md text-pure-white placeholder-dark-outline focus:border-dark-primary focus:outline-none"
                      />
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-label-sm text-dark-on-surface-variant">Phone Number</span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 11223"
                          className="rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 text-body-md text-pure-white placeholder-dark-outline focus:border-dark-primary focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-label-sm text-dark-on-surface-variant">Showroom City</span>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 text-body-md text-pure-white focus:border-dark-primary focus:outline-none"
                        >
                          <option value="Mumbai">Mumbai</option>
                          <option value="New Delhi">New Delhi</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Pune">Pune</option>
                          <option value="Chennai">Chennai</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  {formError && (
                    <p className="font-body text-body-sm text-dark-error" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
                  >
                    Confirm Priority Reservation
                  </button>
                </form>
              </>
            )
          ) : bookings.length === 0 ? (
            <div className="py-14 px-4 rounded-md bg-dark-surface-container border border-dark-outline-variant text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-display-md text-dark-outline" aria-hidden="true">
                event_available
              </span>
              <h3 className="font-headline text-title-lg text-pure-white">No Scheduled Drives Yet</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs">
                Use &ldquo;Book Test Drive&rdquo; or &ldquo;Contact Dealer&rdquo; on any car detail page to track your concierge requests here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-dark-secondary-container text-dark-primary font-label text-label-sm uppercase mb-1">
                        {b.type === 'test-drive'
                          ? 'Test Drive'
                          : b.type === 'dealer-quote'
                            ? 'Dealer Quote'
                            : 'Priority Reservation'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onViewCar(b.carId);
                        }}
                        className="block font-headline text-title-md text-pure-white hover:text-dark-primary text-left cursor-pointer"
                      >
                        {b.carName}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveBooking(b.id)}
                      aria-label={`Delete booking for ${b.carName}`}
                      className="text-dark-outline hover:text-dark-error text-body-sm cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="font-body text-body-sm text-dark-on-surface-variant">
                    {b.variantName} • {b.colorName}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-dark-outline-variant font-label text-label-sm text-dark-on-surface-variant">
                    <span>
                      {b.city} • {b.preferredDate}
                    </span>
                    <span className="text-dark-primary">{b.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
