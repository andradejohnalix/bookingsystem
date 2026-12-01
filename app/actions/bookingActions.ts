'use server';

import { revalidatePath } from 'next/cache';
import { pool } from '@/lib/db';
import type { Room, Booking } from '@/types/booking';

export async function getRooms(): Promise<Room[]> {
  const { rows } = await pool.query(`
    SELECT
      id,
      name,
      type,
      price_per_night AS "pricePerNight",
      max_guests AS "maxGuests",
      size,
      description,
      amenities,
      image
    FROM rooms
    ORDER BY id ASC
  `);
  return rows;
}

export async function getBookings(): Promise<Booking[]> {
  const { rows } = await pool.query(`
    SELECT
      b.id,
      b.room_id AS "roomId",
      r.name AS "roomName",
      b.guest_name AS "guestName",
      TO_CHAR(b.check_in, 'YYYY-MM-DD') AS "checkIn",
      TO_CHAR(b.check_out, 'YYYY-MM-DD') AS "checkOut",
      b.total_price AS "totalPrice"
    FROM bookings b
    JOIN rooms r ON b.room_id = r.id
    ORDER BY b.created_at DESC
  `);
  return rows;
}

export async function createBooking(input: {
  roomId: number;
  guestName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
}): Promise<{ success: boolean; error?: string }> {
  // Check for overlapping dates directly in PostgreSQL
  const conflictCheck = await pool.query(
    `
    SELECT 1 FROM bookings
    WHERE room_id = $1
      AND $2::date < check_out
      AND $3::date > check_in
    LIMIT 1
    `,
    [input.roomId, input.checkIn, input.checkOut]
  );

  if ((conflictCheck.rowCount ?? 0) > 0) {
    return {
      success: false,
      error: 'Selected dates conflict with an existing reservation in the database.',
    };
  }

  await pool.query(
    `
    INSERT INTO bookings (room_id, guest_name, check_in, check_out, total_price)
    VALUES ($1, $2, $3::date, $4::date, $5)
    `,
    [input.roomId, input.guestName, input.checkIn, input.checkOut, input.totalPrice]
  );

  revalidatePath('/');
  return { success: true };
}

export async function cancelBooking(bookingId: string): Promise<void> {
  await pool.query('DELETE FROM bookings WHERE id = $1', [bookingId]);
  revalidatePath('/');
}