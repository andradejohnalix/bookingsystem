'use client';

import { X, Users, Maximize2, Check, ArrowUpRight, Clock } from 'lucide-react';
import type { Room } from '@/types/booking';

interface RoomDetailsModalProps {
  room: Room;
  onClose: () => void;
  onProceedToBook: (room: Room) => void;
}

export default function RoomDetailsModal({
  room,
  onClose,
  onProceedToBook,
}: RoomDetailsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-white/15 bg-zinc-950 shadow-2xl">
        <div className="relative h-72 sm:h-80">
          <img
            src={room.image}
            alt={room.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 p-2.5 text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <span className="rounded-full border border-amber-400/30 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300 backdrop-blur-md">
              {room.type} Collection
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
              {room.name}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-6 border-b border-white/10 pb-5 text-xs text-zinc-300">
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4 text-amber-400" />
              Up to {room.maxGuests} Guests
            </span>
            <span className="flex items-center gap-2">
              <Maximize2 className="h-4 w-4 text-amber-400" />
              {room.size}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-400" />
              Check-in 2 PM • Check-out 12 PM
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-300">
            {room.description} Crafted with acoustic glazing, natural volcanic stone, and curated ambient lighting.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {room.amenities.map((amenity) => (
              <div
                key={amenity}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-200"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-zinc-400">
                Nightly Rate
              </span>
              <span className="font-serif text-3xl font-bold text-white">
                ₱{room.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-zinc-400"> / night</span>
            </div>

            <button
              onClick={() => onProceedToBook(room)}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-amber-300"
            >
              Book This Suite
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}