import { BookingInquiry } from '../types';
import { getStoredBookings, saveStoredBookings } from './storage';

export async function getBookings(): Promise<BookingInquiry[]> {
  const bookings = getStoredBookings();
  return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createBooking(
  data: Omit<BookingInquiry, 'id' | 'createdAt' | 'status'>
): Promise<BookingInquiry> {
  const bookings = getStoredBookings();
  const newBooking: BookingInquiry = {
    ...data,
    id: `book_${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  saveStoredBookings([newBooking, ...bookings]);
  return newBooking;
}

export async function updateBookingStatus(
  id: string,
  status: BookingInquiry['status']
): Promise<BookingInquiry> {
  const bookings = getStoredBookings();
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) {
    throw new Error(`Booking ${id} not found`);
  }

  bookings[index].status = status;
  saveStoredBookings([...bookings]);
  return bookings[index];
}
