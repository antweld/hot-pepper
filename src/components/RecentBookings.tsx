import type { RecentBooking } from "../mocks/dashboardMock";

interface RecentBookingsProps {
  bookings: RecentBooking[];
}

function RecentBookings({ bookings }: RecentBookingsProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Последние записи</h3>
          <p>Недавно созданные заявки</p>
        </div>
      </div>

      <div className="booking-list">
        {bookings.map((booking) => (
          <div className="booking-row" key={booking.id}>
            <div className="car-icon">
              🚘
            </div>

            <div className="booking-info">
              <strong>{booking.carModel}</strong>
              <span>
                {booking.clientName} · {booking.service}
              </span>
            </div>

            <div className="booking-status">
              {booking.status}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentBookings;
