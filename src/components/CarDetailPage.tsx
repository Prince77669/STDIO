import React, { useEffect, useMemo, useState } from 'react';
import { getCarById } from '../data/cars';
import { Car } from '../types/car';
import { CarImage } from './CarImage';

interface CarDetailPageProps {
  car: Car;
  isWishlisted: boolean;
  isComparing: boolean;
  isInCart: boolean;
  onBackToCatalog: () => void;
  onSelectCar: (carId: string) => void;
  onToggleWishlist: (carId: string) => void;
  onToggleCompare: (carId: string) => void;
  onReserveInCart: (carId: string, variantIndex: number, colorIndex: number) => void;
  onBookTestDrive: (car: Car, variantIndex: number, colorIndex: number) => void;
  onContactDealer: (car: Car, variantIndex: number, colorIndex: number) => void;
}

export const CarDetailPage: React.FC<CarDetailPageProps> = ({
  car,
  isWishlisted,
  isComparing,
  isInCart,
  onBackToCatalog,
  onSelectCar,
  onToggleWishlist,
  onToggleCompare,
  onReserveInCart,
  onBookTestDrive,
  onContactDealer,
}) => {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(car.defaultVariantIndex);
  const [dpPct, setDpPct] = useState(20);
  const [rateAnn, setRateAnn] = useState(8.5);
  const [tenureMonths, setTenureMonths] = useState(60);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  useEffect(() => {
    setGalleryIdx(0);
    setColorIdx(0);
    setVariantIdx(car.defaultVariantIndex);
    setActionFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [car.id, car.defaultVariantIndex]);

  const activeVariant = car.variants[variantIdx] || car.variants[0];
  const activeColor = car.colors[colorIdx] || car.colors[0];
  const activeGallery = car.gallery[galleryIdx] || car.gallery[0];

  const calculatedEmi = useMemo(() => {
    const principal = activeVariant.priceLakhs * 100000 * (1 - dpPct / 100);
    const r = rateAnn / 12 / 100;
    const emi = (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
    return Math.round(emi);
  }, [activeVariant.priceLakhs, dpPct, rateAnn, tenureMonths]);

  const quickEmiHint = useMemo(() => {
    const principal = activeVariant.priceLakhs * 100000 * 0.8;
    const r = 0.085 / 12;
    const emi = (principal * r * Math.pow(1 + r, 60)) / (Math.pow(1 + r, 60) - 1);
    return `EMI starts at ₹${Math.round(emi).toLocaleString('en-IN')}/mo`;
  }, [activeVariant.priceLakhs]);

  const similarCars = useMemo(() => {
    return car.similarCarIds
      .map((id) => getCarById(id))
      .filter((item): item is Car => Boolean(item));
  }, [car.similarCarIds]);

  const handleBookDriveClick = () => {
    setActionFeedback(
      `Private test drive request registered for ${car.brand} ${car.model} (${activeVariant.name}, ${activeColor.name}). Our CAR BAZAAR Concierge will confirm your slot within 30 minutes.`
    );
    onBookTestDrive(car, variantIdx, colorIdx);
  };

  const handleContactDealerClick = () => {
    setActionFeedback(
      `Certified CAR BAZAAR Dealer desk notified for ${car.brand} ${car.model} (${activeVariant.name}). Direct showroom quote & trade-in valuation will arrive shortly.`
    );
    onContactDealer(car, variantIdx, colorIdx);
  };

  const handleReserveClick = () => {
    onReserveInCart(car.id, variantIdx, colorIdx);
    setActionFeedback(
      `${car.brand} ${car.model} (${activeVariant.name} • ${activeColor.name}) added to your Reservation Cart.`
    );
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
      {/* Breadcrumb + Back to All Cars */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 font-body text-body-sm text-dark-on-surface-variant">
          <button type="button" onClick={onBackToCatalog} className="hover:text-dark-primary transition-colors cursor-pointer">
            Home
          </button>
          <span className="material-symbols-outlined text-body-md text-dark-outline" aria-hidden="true">
            chevron_right
          </span>
          <button type="button" onClick={onBackToCatalog} className="hover:text-dark-primary transition-colors cursor-pointer">
            All Cars
          </button>
          <span className="material-symbols-outlined text-body-md text-dark-outline" aria-hidden="true">
            chevron_right
          </span>
          <span className="text-dark-on-surface">{car.brand}</span>
          <span className="material-symbols-outlined text-body-md text-dark-outline" aria-hidden="true">
            chevron_right
          </span>
          <span className="text-dark-primary font-label">{car.model}</span>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleCompare(car.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded border font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
              isComparing
                ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
                : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-dark-primary hover:text-dark-primary'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              compare_arrows
            </span>
            <span>{isComparing ? 'Comparing' : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleWishlist(car.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded border font-label text-label-md transition-colors whitespace-nowrap cursor-pointer ${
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
            <span>{isWishlisted ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-md hover:border-dark-primary hover:text-dark-primary transition-colors whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to All Cars</span>
          </button>
        </div>
      </div>

      {/* Top Hero Split: Full-Width Gallery + Purchase / Variant / Colour Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Large Car Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-dark-surface-container-lowest border border-dark-outline-variant">
            <CarImage
              src={activeGallery.url}
              alt={activeGallery.alt}
              className="w-full h-full object-cover transition-opacity duration-150"
              fallbackLabel={`${car.brand} ${car.model}`}
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-obsidian/85 border border-dark-outline-variant font-label text-label-sm text-pure-white">
              {car.category}
            </span>
            <span className="absolute bottom-4 left-4 px-3 py-1 rounded bg-obsidian/85 border border-dark-outline-variant font-label text-label-sm text-dark-on-surface">
              {activeGallery.label}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {car.gallery.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setGalleryIdx(idx)}
                className={`relative aspect-[16/10] rounded overflow-hidden border-2 bg-dark-surface-container-lowest transition-colors cursor-pointer ${
                  idx === galleryIdx
                    ? 'border-dark-primary'
                    : 'border-dark-outline-variant hover:border-dark-primary'
                }`}
              >
                <CarImage
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel={item.label}
                />
                <span className="hidden sm:inline absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-obsidian/85 font-label text-label-sm text-pure-white">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right 5 cols: Identity, Price, Colours, Variants, CTAs */}
        <div className="lg:col-span-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-dark-primary uppercase">{car.brand}</span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              {car.brand} {car.model}
            </h1>
            <div className="flex items-center gap-2 pt-1">
              <span className="font-label text-label-md text-dark-primary tabular-nums">
                ★★★★★ {car.rating.toFixed(1)}
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
                ({car.reviews.toLocaleString('en-IN')} verified reviews)
              </span>
            </div>
          </div>

          {/* Prominent Price Block */}
          <div className="p-4 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
            <span className="font-label text-label-sm text-dark-on-surface-variant uppercase">
              Ex-Showroom Price
            </span>
            <div className="flex items-baseline flex-wrap gap-3">
              <span className="font-title text-headline-md text-dark-primary tabular-nums">
                {activeVariant.price}
              </span>
              <span className="font-body text-body-md text-dark-outline line-through tabular-nums">
                {car.originalPrice}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm tabular-nums">
                {car.discount}
              </span>
            </div>
            <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
              {quickEmiHint}
            </span>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{car.detailDesc}</p>

          {/* Available Colours */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-pure-white">Available Colours</span>
              <span className="font-body text-body-sm text-dark-primary text-right">{activeColor.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {car.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  aria-label={`Select colour ${c.name}`}
                  title={c.name}
                  className={`w-9 h-9 rounded-full border-2 transition-transform cursor-pointer ${
                    idx === colorIdx
                      ? 'border-dark-primary scale-110'
                      : 'border-dark-outline-variant hover:border-pure-white'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Available Variants & Prices */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-md text-pure-white">Available Variants</span>
            <div className="flex flex-col gap-2">
              {car.variants.map((variant, idx) => (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`w-full text-left p-3 rounded border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    idx === variantIdx
                      ? 'border-dark-primary bg-dark-surface-container-high'
                      : 'border-dark-outline-variant bg-dark-surface-container hover:border-dark-primary'
                  }`}
                >
                  <div>
                    <div className="font-label text-label-lg text-pure-white">{variant.name}</div>
                    <div className="font-body text-body-sm text-dark-on-surface-variant">{variant.subtitle}</div>
                  </div>
                  <span className="font-title text-title-md text-dark-primary tabular-nums shrink-0">
                    {variant.price}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleBookDriveClick}
              className="py-3 px-5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                event_available
              </span>
              <span>Book Test Drive</span>
            </button>
            <button
              type="button"
              onClick={handleContactDealerClick}
              className="py-3 px-5 rounded border border-dark-outline-variant bg-dark-surface-container text-pure-white font-label text-label-lg hover:border-dark-primary hover:text-dark-primary transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                support_agent
              </span>
              <span>Contact Dealer</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReserveClick}
            className="w-full py-2.5 px-5 rounded border border-dark-primary/60 bg-dark-surface-container text-dark-primary font-label text-label-md hover:bg-dark-secondary-container transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_cart
            </span>
            <span>{isInCart ? 'Update Reservation in Cart' : 'Reserve Online (Add to Cart)'}</span>
          </button>

          {actionFeedback && (
            <div
              role="status"
              className="p-3.5 rounded bg-dark-secondary-container border border-dark-primary text-dark-on-secondary-container font-body text-body-sm"
            >
              {actionFeedback}
            </div>
          )}
        </div>
      </section>

      {/* Complete Specifications: Engine & Performance */}
      <section className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-5">
        <div className="flex items-center gap-2.5 border-b border-dark-outline-variant pb-4">
          <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
            engineering
          </span>
          <h2 className="font-headline text-headline-md text-pure-white">
            Engine, Performance &amp; Core Specifications
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {car.specs.map((spec) => (
            <div
              key={spec.label}
              className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant"
            >
              <div className="font-label text-label-sm text-dark-on-surface-variant uppercase">{spec.label}</div>
              <div className="font-title text-title-md text-pure-white mt-1 tabular-nums">{spec.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interior, Exterior & Safety Details */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-dark-primary">
            <span className="material-symbols-outlined" aria-hidden="true">
              directions_car
            </span>
            <h3 className="font-headline text-title-lg text-pure-white">Exterior Details</h3>
          </div>
          <ul className="flex flex-col gap-3 font-body text-body-md text-dark-on-surface-variant">
            {car.exteriorDetails.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="material-symbols-outlined text-body-md text-dark-primary mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-dark-primary">
            <span className="material-symbols-outlined" aria-hidden="true">
              airline_seat_recline_extra
            </span>
            <h3 className="font-headline text-title-lg text-pure-white">Interior Details</h3>
          </div>
          <ul className="flex flex-col gap-3 font-body text-body-md text-dark-on-surface-variant">
            {car.interiorDetails.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="material-symbols-outlined text-body-md text-dark-primary mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-dark-primary">
            <span className="material-symbols-outlined" aria-hidden="true">
              verified_user
            </span>
            <h3 className="font-headline text-title-lg text-pure-white">Safety Features</h3>
          </div>
          <ul className="flex flex-col gap-3 font-body text-body-md text-dark-on-surface-variant">
            {car.safetyFeatures.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="material-symbols-outlined text-body-md text-dark-primary mt-0.5" aria-hidden="true">
                  shield
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EMI Calculator + Customer Reviews */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive EMI Calculator */}
        <div className="lg:col-span-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-5">
          <div className="flex items-center gap-2.5 border-b border-dark-outline-variant pb-4">
            <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
              calculate
            </span>
            <h2 className="font-headline text-headline-md text-pure-white">EMI Calculator</h2>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between font-label text-label-md mb-1.5">
                <span className="text-dark-on-surface-variant">Down Payment</span>
                <span className="text-dark-primary tabular-nums">{dpPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={dpPct}
                onChange={(e) => setDpPct(Number(e.target.value))}
                aria-label="Down Payment Percentage"
                className="w-full accent-gold cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-label text-label-md mb-1.5">
                <span className="text-dark-on-surface-variant">Interest Rate (p.a.)</span>
                <span className="text-dark-primary tabular-nums">{rateAnn}%</span>
              </div>
              <input
                type="range"
                min={7}
                max={13}
                step={0.5}
                value={rateAnn}
                onChange={(e) => setRateAnn(Number(e.target.value))}
                aria-label="Annual Interest Rate"
                className="w-full accent-gold cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-label text-label-md mb-1.5">
                <span className="text-dark-on-surface-variant">Loan Tenure</span>
                <span className="text-dark-primary tabular-nums">{tenureMonths} Months</span>
              </div>
              <input
                type="range"
                min={12}
                max={84}
                step={12}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                aria-label="Loan Tenure in Months"
                className="w-full accent-gold cursor-pointer"
              />
            </div>
          </div>

          <div className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-label text-label-md text-dark-on-surface-variant">Estimated Monthly EMI</span>
              <span className="font-body text-body-sm text-dark-outline">{activeVariant.name}</span>
            </div>
            <span className="font-title text-headline-md text-dark-primary tabular-nums">
              ₹{calculatedEmi.toLocaleString('en-IN')} / mo
            </span>
          </div>
        </div>

        {/* Customer Reviews & Ratings */}
        <div className="lg:col-span-6 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-dark-outline-variant pb-4">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden="true">
                reviews
              </span>
              <h2 className="font-headline text-headline-md text-pure-white">Customer Reviews</h2>
            </div>
            <span className="font-label text-label-md text-dark-primary tabular-nums">
              ★ {car.rating.toFixed(1)} ({car.reviews})
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {car.customerReviews.map((review) => (
              <article
                key={review.author}
                className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-pure-white">
                    {review.author}{' '}
                    <span className="text-dark-on-surface-variant font-body text-body-sm">• {review.city}</span>
                  </span>
                  <span className="text-dark-primary font-label text-label-sm" aria-label={`${review.stars} stars`}>
                    {'★'.repeat(review.stars)}
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{review.comment}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Similar Cars Recommendations */}
      <section className="flex flex-col gap-6 pt-4 border-t border-dark-outline-variant">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-md text-pure-white">Similar Cars You May Like</h2>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="font-label text-label-md text-dark-primary hover:underline cursor-pointer"
          >
            View All Cars
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {similarCars.map((sim) => (
            <button
              key={sim.id}
              type="button"
              onClick={() => onSelectCar(sim.id)}
              className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden flex flex-col hover:border-dark-primary transition-colors group text-left cursor-pointer"
            >
              <div className="aspect-[16/10] w-full bg-dark-surface-container-lowest overflow-hidden">
                <CarImage
                  src={sim.image}
                  alt={`${sim.brand} ${sim.model}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  fallbackLabel={`${sim.brand} ${sim.model}`}
                />
              </div>
              <div className="p-4 flex flex-col gap-1.5">
                <span className="font-title text-title-md text-dark-primary tabular-nums">{sim.price}</span>
                <h3 className="font-headline text-title-lg text-pure-white">
                  {sim.brand} {sim.model}
                </h3>
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  {sim.engine} • {sim.mileage}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
