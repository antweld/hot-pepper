import { useState } from "react";
import { Search, Trash2, CalendarDays, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { getBookings, saveBookings } from "../storage";
import type { Booking, BookingStatus } from "../types";

const statuses: BookingStatus[] = [
  "Новая",
  "Ожидает подтверждения",
  "Подтверждена",
  "В работе",
  "Завершена",
  "Отменена",
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(getBookings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Все");

  function changeStatus(id: number, status: BookingStatus) {
    const updated = bookings.map((booking) =>
      booking.id === id ? { ...booking, status } : booking
    );

    setBookings(updated);
    saveBookings(updated);
  }

  function removeBooking(id: number) {
    if (!confirm("Вы действительно хотите удалить эту запись?")) return;

    const updated = bookings.filter((booking) => booking.id !== id);

    setBookings(updated);
    saveBookings(updated);
  }

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.clientName.toLowerCase().includes(search.toLowerCase()) ||
      booking.carModel.toLowerCase().includes(search.toLowerCase()) ||
      booking.phone.includes(search);

    const matchesStatus =
      statusFilter === "Все" || booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bookings-page">
      <div className="page-heading">
        <div>
          <h1>Записи клиентов</h1>
          <p>Управление записями и обслуживание автомобилей</p>
        </div>

        <div className="booking-heading-actions">
          <div className="booking-total">
            Всего записей: <strong>{bookings.length}</strong>
          </div>

          <Link to="/bookings/new" className="primary-button">
            <Plus size={17} />
            Новая запись
          </Link>
        </div>
      </div>

      <div className="booking-filters">
        <div className="booking-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Поиск клиента, автомобиля или телефона..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="Все">Все статусы</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="bookings-list">
        {filteredBookings.length === 0 ? (
          <div className="empty-bookings">
            <CalendarDays size={36} />
            <h3>Записи не найдены</h3>
            <p>Попробуйте изменить параметры поиска.</p>

            <Link to="/bookings/new" className="primary-button">
              <Plus size={17} />
              Создать запись
            </Link>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div className="booking-card" key={booking.id}>
              <div className="booking-card-top">
                <div>
                  <span className="booking-id">№{booking.id}</span>
                  <h3>{booking.clientName}</h3>
                  <p>{booking.phone}</p>
                </div>

                <button
                  className="delete-booking"
                  onClick={() => removeBooking(booking.id)}
                  title="Удалить запись"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="booking-details">
                <div>
                  <span>Автомобиль</span>
                  <strong>{booking.carModel}</strong>
                </div>

                <div>
                  <span>Услуга</span>
                  <strong>{booking.service}</strong>
                </div>

                <div>
                  <span>Дата и время</span>
                  <strong>
                    {booking.appointmentDate} · {booking.appointmentTime}
                  </strong>
                </div>

                <div>
                  <span>Стоимость</span>
                  <strong>
                    {booking.estimatedPrice.toLocaleString("ru-RU")} ₽
                  </strong>
                </div>
              </div>

              <div className="booking-card-bottom">
                <span className="booking-source">
                  {booking.isWebsiteBooking
                    ? "Онлайн-запись"
                    : "Запись сотрудником"}
                </span>

                <select
                  value={booking.status}
                  onChange={(event) =>
                    changeStatus(
                      booking.id,
                      event.target.value as BookingStatus
                    )
                  }
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}