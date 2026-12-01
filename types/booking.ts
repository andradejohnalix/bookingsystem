export interface Room {
  id: number;
  name: string;
  type: 'Standard' | 'Deluxe' | 'Suite';
  pricePerNight: number;
  maxGuests: number;
  size: string;
  description: string;
  amenities: string[];
  image: string;
}

export interface Booking {
  id: string;
  roomId: number;
  roomName: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
}