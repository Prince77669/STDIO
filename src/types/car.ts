export type CarCategory = 'Sports' | 'Luxury' | 'SUV' | 'Electric';

export interface CarGalleryItem {
  url: string;
  label: string;
  alt: string;
}

export interface CarColorOption {
  name: string;
  hex: string;
}

export interface CarVariantOption {
  name: string;
  subtitle: string;
  price: string;
  priceLakhs: number;
}

export interface CarSpecGridItem {
  label: string;
  value: string;
}

export interface CarReview {
  author: string;
  city: string;
  stars: number;
  comment: string;
}

export interface Car {
  id: string;
  brand: string;
  model: string;
  category: CarCategory;
  price: string;
  priceVal: number;
  originalPrice: string;
  discount: string;
  emiHint: string;
  rating: number;
  reviews: number;
  engine: string;
  fuel: string;
  transmission: string;
  mileage: string;
  seating: string;
  image: string;
  cardDesc: string;
  detailDesc: string;
  gallery: CarGalleryItem[];
  colors: CarColorOption[];
  variants: CarVariantOption[];
  defaultVariantIndex: number;
  specs: CarSpecGridItem[];
  exteriorDetails: string[];
  interiorDetails: string[];
  safetyFeatures: string[];
  customerReviews: CarReview[];
  similarCarIds: string[];
}

export interface CartReservationItem {
  carId: string;
  variantIndex: number;
  colorIndex: number;
  bookingTokenLakhs: number;
  addedAt: string;
}

export interface TestDriveBooking {
  id: string;
  carId: string;
  carName: string;
  variantName: string;
  colorName: string;
  preferredDate: string;
  city: string;
  phone: string;
  type: 'test-drive' | 'dealer-quote' | 'reservation';
  createdAt: string;
}

export interface UserSession {
  name: string;
  email: string;
  city: string;
}
