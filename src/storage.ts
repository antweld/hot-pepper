import { bookings } from "./data";
import type { Booking } from "./types";

const STORAGE_KEY = "hot-pepper-bookings";

export function getBookings(): Booking[] {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved) as Booking[];
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  return bookings;
}

export function saveBookings(data: Booking[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addBooking(booking: Booking): void {
  const current = getBookings();
  saveBookings([...current, booking]);
}

export function updateBooking(updated: Booking): void {
  const current = getBookings();

  const result = current.map((booking) =>
    booking.id === updated.id ? updated : booking
  );

  saveBookings(result);
}

export function deleteBooking(id: number): void {
  const current = getBookings();
  saveBookings(current.filter((booking) => booking.id !== id));
}