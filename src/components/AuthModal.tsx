import React, { useState } from 'react';
import { UserSession } from '../types/car';

interface AuthModalProps {
  isOpen: boolean;
  user: UserSession | null;
  wishlistCount: number;
  cartCount: number;
  bookingsCount: number;
  onClose: () => void;
  onLogin: (session: UserSession) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  user,
  wishlistCount,
  cartCount,
  bookingsCount,
  onClose,
  onLogin,
  onLogout,
}) => {
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [city, setCity] = useState(user?.city ?? 'Mumbai');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter both your full name and email address.');
      return;
    }
    setError(null);
    onLogin({
      name: name.trim(),
      email: email.trim(),
      city: city.trim() || 'Mumbai',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Member Account"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-dark-surface-container-low border border-dark-outline-variant overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-title-lg text-dark-primary" aria-hidden="true">
              person
            </span>
            <h2 className="font-headline text-title-lg text-pure-white">
              {user ? 'CAR BAZAAR Member' : 'Member Sign In'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-9 h-9 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6">
          {user ? (
            <div className="flex flex-col gap-5">
              <div className="p-4 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
                <span className="font-headline text-title-lg text-pure-white">{user.name}</span>
                <span className="font-body text-body-md text-dark-on-surface-variant">{user.email}</span>
                <span className="font-label text-label-sm text-dark-primary uppercase pt-1">
                  Preferred Showroom: {user.city}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant">
                  <div className="font-title text-title-lg text-dark-primary tabular-nums">{wishlistCount}</div>
                  <div className="font-label text-label-sm text-dark-on-surface-variant">Saved</div>
                </div>
                <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant">
                  <div className="font-title text-title-lg text-dark-primary tabular-nums">{cartCount}</div>
                  <div className="font-label text-label-sm text-dark-on-surface-variant">In Cart</div>
                </div>
                <div className="p-3 rounded bg-dark-surface-container border border-dark-outline-variant">
                  <div className="font-title text-title-lg text-dark-primary tabular-nums">{bookingsCount}</div>
                  <div className="font-label text-label-sm text-dark-on-surface-variant">Requests</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded border border-dark-outline-variant bg-dark-surface-container text-pure-white font-label text-label-md hover:border-dark-primary hover:text-dark-primary transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Sign in to save your shortlisted vehicles, track concierge test drives, and speed up priority showroom reservations.
              </p>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-dark-on-surface-variant">Full Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rohan Kapoor"
                  className="rounded bg-dark-surface-container border border-dark-outline-variant px-3.5 py-2.5 text-body-md text-pure-white placeholder-dark-outline focus:border-dark-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-dark-on-surface-variant">Email Address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rohan.kapoor@example.com"
                  className="rounded bg-dark-surface-container border border-dark-outline-variant px-3.5 py-2.5 text-body-md text-pure-white placeholder-dark-outline focus:border-dark-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-dark-on-surface-variant">Preferred City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded bg-dark-surface-container border border-dark-outline-variant px-3.5 py-2.5 text-body-md text-pure-white focus:border-dark-primary focus:outline-none"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="New Delhi">New Delhi</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </label>

              {error && (
                <p className="font-body text-body-sm text-dark-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-primary-container transition-colors cursor-pointer"
              >
                Continue to CAR BAZAAR
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
