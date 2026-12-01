'use client';

import { useState, useTransition } from 'react';
import { X, Calendar, UserCheck, ShieldCheck, Sparkles, Loader2 } from 'lucide-react';
import { createBooking } from '@/app/actions/bookingActions';
import type { Room } from '@/types/booking';

interface BookingModalProps {
  room: Room;
  onClose: () => void;
  onSuccess: (roomName: string) => void;
}

export default function BookingModal({
  room,
  onClose,
  onSuccess,
}: BookingModalProps) {
  const [guestName, setGuestName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const nights = calculateNights();
  const totalPrice = nights * room.pricePerNight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!guestName.trim()) {
      setError('Please enter the primary guest name.');
      return;
    }
    if (nights <= 0) {
      setError('Check-out must be at least one night after check-in.');
      return;
    }

    startTransition(async () => {
      const result = await createBooking({
        roomId: room.id,
        guestName: guestName.trim(),
        checkIn,
        checkOut,
        totalPrice,
      });

      if (!result.success) {
        setError(result.error || 'Could not complete reservation.');
        return;
      }

      onSuccess(room.name);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md">
      <div className="flex-1" onClick={onClose} />

      <div className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/10 bg-zinc-950 p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">
                Private Reservation
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                {room.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-white/5 p-2.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-900/70 p-3">
            <img
              src={room.image}
              alt={room.name}
              className="h-16 w-20 rounded-xl object-cover"
            />
            <div>
              <span className="text-[11px] uppercase tracking-wider text-amber-300">
                {room.type} • {room.size}
              </span>
              <p className="mt-0.5 font-serif text-lg font-semibold text-white">
                ₱{room.pricePerNight.toLocaleString()}{' '}
                <span className="font-sans text-xs font-normal text-zinc-400">
                  / night
                </span>
              </p>
            </div>
          </div>

          <form id="booking-form" onSubmit={handleSubmit} className="mt-6 space-y-5">
            {error && (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                {error}
              </div>
            )}

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                <UserCheck className="h-3.5 w-3.5 text-amber-400" />
                Guest Full Name
              </label>
              <input
                type="text"
                placeholder="e.g., Alix Andrade"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setError('');
                }}
                className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-500 transition focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-amber-400" />
                  Arrival
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setError('');
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-3.5 py-3 text-sm text-white transition focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-amber-400" />
                  Departure
                </label>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setError('');
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-3.5 py-3 text-sm text-white transition focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>
                  ₱{room.pricePerNight.toLocaleString()} × {nights}{' '}
                  {nights === 1 ? 'night' : 'nights'}
                </span>
                <span className="inline-flex items-center gap-1 text-amber-300">
                  <Sparkles className="h-3 w-3" /> All-inclusive
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-300">
                  Total Stay
                </span>
                <span className="font-serif text-3xl font-bold text-white">
                  ₱{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </form>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5">
          <div className="mb-4 flex items-center gap-2 text-xs text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Synced live to Supabase PostgreSQL</span>
          </div>

          <button
            type="submit"
            form="booking-form"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 py-3.5 text-xs font-bold uppercase tracking-widest text-zinc-950 transition hover:bg-amber-300 disabled:opacity-60"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {isPending ? 'Confirming...' : 'Confirm Reservation'}
          </button>
        </div>
      </div>
    </div>
  );
}