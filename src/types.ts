export type BookingStatus =
  | "Новая"
  | "Ожидает подтверждения"
  | "Подтверждена"
  | "В работе"
  | "Завершена"
  | "Отменена";

export interface Booking {
  id: number;
  clientName: string;
  phone: string;
  carModel: string;
  carDescription: string;
  service: string;
  appointmentDate: string;
  appointmentTime: string;
  estimatedPrice: number;
  duration: number;
  status: BookingStatus;
  isWebsiteBooking: boolean;
  discount: number;
  employeeId: number | null;
}

export interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
  bonuses: number;
  fines: number;
}

export interface Client {
  id: number;
  name: string;
  phone: string;
  email: string;
  carModel: string;
  totalOrders: number;
}