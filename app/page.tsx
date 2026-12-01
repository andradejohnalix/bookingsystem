import { getRooms, getBookings } from './actions/bookingActions';
import AureliaClient from '@/components/AureliaClient';

export default async function HomePage() {
  const [rooms, bookings] = await Promise.all([getRooms(), getBookings()]);

  return <AureliaClient initialRooms={rooms} initialBookings={bookings} />;
}