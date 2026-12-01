'use client';

import { useState, useTransition } from 'react';
import {
  Compass,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  CalendarDays,
  User,
  Trash2,
} from 'lucide-react';
import RoomCard from './RoomCard';
import SearchFilter from './SearchFilter';
import BookingModal from './BookingModal';
import RoomDetailsModal from './RoomDetailsModal';
import { cancelBooking } from '@/app/actions/bookingActions';
import type { Room, Booking } from '@/types/booking';

interface AureliaClientProps {
  initialRooms: Room[];
  initialBookings: Booking[];
}

export default function AureliaClient({
  initialRooms,
  initialBookings,
}: AureliaClientProps) {
  const [activeTab, setActiveTab] = useState<'rooms' | 'bookings'>('rooms');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [minGuests, setMinGuests] = useState<number>(1);
  const [maxPrice, setMaxPrice] = useState<number>(12000);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [viewingRoom, setViewingRoom] = useState<Room | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredRooms = initialRooms.filter((room) => {
    const matchesType = selectedType === 'All' || room.type === selectedType;
    const matchesGuests = room.maxGuests >= minGuests;
    const matchesPrice = room.pricePerNight <= maxPrice;
    return matchesType && matchesGuests && matchesPrice;
  });

  const handleBookingSuccess = (roomName: string) => {
    setSelectedRoom(null);
    setActiveTab('bookings');
    showToast(`Saved to PostgreSQL: ${roomName}`);
  };

  const handleCancel = (bookingId: string) => {
    startTransition(async () => {
      await cancelBooking(bookingId);
      showToast('Reservation removed from database.');
    });
  };

  const totalSpent = initialBookings.reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#09090B] text-zinc-100">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.08),transparent_65%)]" />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-amber-400/30 bg-zinc-900/95 px-5 py-3 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Glass Pill Navbar */}
      <header className="fixed inset-x-0 top-5 z-40 px-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/15 bg-zinc-900/75 px-5 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <button
            onClick={() => setActiveTab('rooms')}
            className="flex items-center gap-2 text-left"
          >
            <Compass className="h-5 w-5 text-amber-400" />
            <span className="font-serif text-xl font-bold tracking-[0.15em] text-white">
              AURELIA
            </span>
          </button>

          <nav className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('rooms')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === 'rooms'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-300 hover:bg-white/10'
              }`}
            >
              Sanctuaries
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === 'bookings'
                  ? 'bg-amber-400 text-zinc-950'
                  : 'border border-white/15 bg-white/5 text-amber-300 hover:bg-white/10'
              }`}
            >
              My Stays ({initialBookings.length})
            </button>
          </nav>
        </div>
      </header>

      {/* Architectural Hero */}
      {activeTab === 'rooms' && (
        <section className="relative overflow-hidden px-6 pb-16 pt-44">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600"
            alt="Aurelia Sanctuary"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/60 to-[#09090B]" />

          <div className="relative mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Architectural Coastal Living
            </div>

            <h1 className="mt-5 max-w-3xl font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Sanctuaries carved between sea and shadow.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Private cliffside villas and horizon suites engineered for total stillness, panoramic ocean views, and bespoke hospitality.
            </p>
          </div>
        </section>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24">
        {activeTab === 'rooms' ? (
          <>
            <SearchFilter
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              minGuests={minGuests}
              onGuestsChange={setMinGuests}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {filteredRooms.map((room, index) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  featured={index === 0}
                  onSelectRoom={(r) => setSelectedRoom(r)}
                  onViewDetails={(r) => setViewingRoom(r)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="pt-32">
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-400">
                  Supabase PostgreSQL Ledger
                </span>
                <h2 className="mt-1 font-serif text-4xl font-semibold text-white">
                  Your Reservations
                </h2>
              </div>

              <div className="flex items-center gap-6">
                {initialBookings.length > 0 && (
                  <div className="text-right">
                    <span className="block text-[10px] uppercase tracking-widest text-zinc-400">
                      Total Folio
                    </span>
                    <span className="font-serif text-2xl font-bold text-amber-300">
                      ₱{totalSpent.toLocaleString()}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setActiveTab('rooms')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Sanctuaries
                </button>
              </div>
            </div>

            {initialBookings.length === 0 ? (
              <div className="rounded-[2rem] border border-dashed border-white/15 bg-zinc-900/40 p-16 text-center">
                <p className="font-serif text-2xl text-zinc-200">
                  No upcoming stays in the database.
                </p>
                <button
                  onClick={() => setActiveTab('rooms')}
                  className="mt-6 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-950 transition hover:bg-amber-300"
                >
                  Explore Sanctuaries
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {initialBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md sm:flex-row sm:items-center"
                  >
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Confirmed in Postgres
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-white">
                        {booking.roomName}
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                        <span className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-amber-400" />
                          {booking.guestName}
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-amber-400" />
                          {booking.checkIn} → {booking.checkOut}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-4 sm:border-t-0 sm:pt-0">
                      <div className="sm:text-right">
                        <span className="block text-[10px] uppercase tracking-widest text-zinc-400">
                          Total Paid
                        </span>
                        <span className="font-serif text-2xl font-bold text-white">
                          ₱{booking.totalPrice.toLocaleString()}
                        </span>
                      </div>

                      <button
                        onClick={() => handleCancel(booking.id)}
                        disabled={isPending}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 bg-zinc-950 text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
          <div className="flex items-center gap-2.5 text-white">
            <Compass className="h-5 w-5 text-amber-400" />
            <span className="font-serif text-xl font-bold tracking-wider">
              AURELIA
            </span>
          </div>
          <p className="text-xs text-zinc-500">
            Samal Coastal Cove, Davao Gulf • Powered by Next.js & Supabase
          </p>
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Aurelia Sanctuary
          </p>
        </div>
      </footer>

      {viewingRoom && (
        <RoomDetailsModal
          room={viewingRoom}
          onClose={() => setViewingRoom(null)}
          onProceedToBook={(r) => {
            setViewingRoom(null);
            setSelectedRoom(r);
          }}
        />
      )}

      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}