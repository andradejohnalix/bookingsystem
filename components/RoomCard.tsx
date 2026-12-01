'use client';

import { Users, Maximize2, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Room } from '@/types/booking';

interface RoomCardProps {
  room: Room;
  featured?: boolean;
  onSelectRoom: (room: Room) => void;
  onViewDetails: (room: Room) => void;
}

export default function RoomCard({
  room,
  featured = false,
  onSelectRoom,
  onViewDetails,
}: RoomCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/60 transition-all duration-500 hover:border-amber-400/40 hover:shadow-[0_25px_60px_-15px_rgba(251,191,36,0.12)] ${
        featured ? 'lg:col-span-2 lg:min-h-[460px]' : 'min-h-[430px]'
      }`}
    >
      <div
        onClick={() => onViewDetails(room)}
        className="absolute inset-0 cursor-pointer overflow-hidden"
      >
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-black/20" />
      </div>

      <div className="relative z-10 flex items-center justify-between p-6">
        <span className="rounded-full border border-white/15 bg-black/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-md">
          {room.type}
        </span>

        <button
          onClick={() => onViewDetails(room)}
          className="rounded-full border border-white/15 bg-black/40 px-3.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300"
        >
          Inspect Suite
        </button>
      </div>

      <div className="relative z-10 flex h-[calc(100%-76px)] flex-col justify-end p-6 sm:p-8">
        <div className="flex items-center gap-3 text-xs text-zinc-300">
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-amber-400" />
            {room.maxGuests} Guests
          </span>
          <span className="text-white/20">•</span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
            {room.size}
          </span>
        </div>

        <h3
          onClick={() => onViewDetails(room)}
          className={`mt-2 cursor-pointer font-serif font-semibold tracking-tight text-white transition-colors group-hover:text-amber-200 ${
            featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {room.name}
        </h3>

        <p className="mt-2 max-w-xl line-clamp-2 text-sm leading-relaxed text-zinc-300/90">
          {room.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {room.amenities.slice(0, featured ? 4 : 3).map((amenity) => (
            <span
              key={amenity}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-zinc-300 backdrop-blur-md"
            >
              <Sparkles className="h-2.5 w-2.5 text-amber-400" />
              {amenity}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <div>
            <span className="font-serif text-3xl font-semibold text-white">
              ₱{room.pricePerNight.toLocaleString()}
            </span>
            <span className="text-xs text-zinc-400"> / night</span>
          </div>

          <button
            onClick={() => onSelectRoom(room)}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-all hover:bg-amber-300 hover:shadow-[0_0_25px_rgba(251,191,36,0.45)] active:scale-95"
          >
            Book Stay
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}