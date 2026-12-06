import React from 'react';
import { Car } from '../types/car';

interface CompareModalProps {
  isOpen: boolean;
  cars: Car[];
  onClose: () => void;
  onRemoveCar: (carId: string) => void;
  onViewCar: (carId: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  cars,
  onClose,
  onRemoveCar,
  onViewCar,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Compare Vehicles"
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-dark-surface-container-low border border-dark-outline-variant">
        <div className="flex items-center justify-between px-6 py-4 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
          <h3 className="font-headline text-headline-md text-pure-white">Side-by-Side Comparison</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="w-9 h-9 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:border-dark-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          {cars.length === 0 ? (
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Select up to 3 cars using &ldquo;+ Compare&rdquo; on any vehicle card.
            </p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-dark-outline-variant">
                  <th className="py-3 pr-4 font-label text-label-md text-dark-on-surface-variant">Specification</th>
                  {cars.map((c) => (
                    <th key={c.id} className="py-3 px-4 font-headline text-title-md text-pure-white">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onViewCar(c.id);
                          }}
                          className="hover:text-dark-primary transition-colors text-left cursor-pointer"
                        >
                          {c.brand} {c.model}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveCar(c.id)}
                          aria-label={`Remove ${c.brand} ${c.model} from comparison`}
                          className="text-dark-outline hover:text-dark-error text-body-sm cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-outline-variant font-body text-body-md">
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Category</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white">
                      {c.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Price</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-dark-primary font-title tabular-nums">
                      {c.price}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Engine</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white">
                      {c.engine}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Fuel</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white">
                      {c.fuel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Transmission</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white">
                      {c.transmission}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Mileage / Range</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white tabular-nums">
                      {c.mileage}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Seating</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-pure-white">
                      {c.seating}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 text-dark-on-surface-variant">Rating</td>
                  {cars.map((c) => (
                    <td key={c.id} className="py-3 px-4 text-dark-primary tabular-nums">
                      ★ {c.rating.toFixed(1)} ({c.reviews.toLocaleString('en-IN')})
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
