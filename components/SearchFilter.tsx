'use client';

import { Users, Wallet } from 'lucide-react';

interface SearchFilterProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
  minGuests: number;
  onGuestsChange: (guests: number) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
}

const CATEGORIES = ['All', 'Standard', 'Deluxe', 'Suite'];

export default function SearchFilter({
  selectedType,
  onTypeChange,
  minGuests,
  onGuestsChange,
  maxPrice,
  onMaxPriceChange,
}: SearchFilterProps) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-zinc-900/70 p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:px-6">
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORIES.map((category) => {
          const active = selectedType === category;
          return (
            <button
              key={category}
              onClick={() => onTypeChange(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                active
                  ? 'bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(251,191,36,0.3)]'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {category === 'All' ? 'All Sanctuaries' : category}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
        <div className="flex items-center gap-2.5">
          <Users className="h-4 w-4 text-amber-400" />
          <select
            value={minGuests}
            onChange={(e) => onGuestsChange(Number(e.target.value))}
            className="cursor-pointer rounded-full border border-white/10 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-200 focus:border-amber-400 focus:outline-none"
          >
            <option value={1}>1+ Guests</option>
            <option value={2}>2+ Guests</option>
            <option value={3}>3+ Guests</option>
            <option value={5}>5 Guests</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <Wallet className="h-4 w-4 text-amber-400" />
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 text-[11px]">
              <span className="uppercase tracking-wider text-zinc-400">Max Rate</span>
              <span className="font-semibold text-amber-300">
                ₱{maxPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={3000}
              max={12000}
              step={500}
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="mt-1 h-1 w-36 cursor-pointer appearance-none rounded-lg bg-zinc-700 accent-amber-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}