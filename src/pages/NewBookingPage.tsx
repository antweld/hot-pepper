import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addBooking, getBookings } from "../storage";
import type { Booking, BookingStatus } from "../types";

export default function NewBookingPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    clientName: "",
    phone: "",
    carModel: "",
    carDescription: "",
    service: "Полировка кузова",
    appointmentDate: "",
    appointmentTime: "10:00",
    estimatedPrice: 15000,
    duration: 3,
    isWebsiteBooking: false,
  });

  function updateField(field: string, value: string | number | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const current = getBookings();

    const newBooking: Booking = {
      id: Math.max(1000, ...current.map((item) => item.id)) + 1,
      ...form,
      status: "Новая" as BookingStatus,
      discount: form.isWebsiteBooking ? 10 : 0,
      employeeId: null,
    };

    if (form.isWebsiteBooking) {
      newBooking.estimatedPrice = Math.round(
        form.estimatedPrice * 0.9
      );
    }

    addBooking(newBooking);

    alert("Запись успешно создана!");

    navigate("/bookings");
  }

  return (
    <div className="new-booking-page">
      <div className="page-heading">
        <div>
          <h1>Новая запись</h1>
          <p>Оформление заказа на обслуживание автомобиля</p>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Информация о клиенте</h3>

          <div className="form-grid">
            <label>
              Имя клиента
              <input
                required
                value={form.clientName}
                onChange={(e) => updateField("clientName", e.target.value)}
                placeholder="Например, Иван Петров"
              />
            </label>

            <label>
              Телефон
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+7 999 123-45-67"
              />
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>Информация об автомобиле</h3>

          <div className="form-grid">
            <label>
              Марка и модель
              <input
                required
                value={form.carModel}
                onChange={(e) => updateField("carModel", e.target.value)}
                placeholder="BMW 5 Series"
              />
            </label>

            <label>
              Описание автомобиля и работ
              <textarea
                required
                value={form.carDescription}
                onChange={(e) => updateField("carDescription", e.target.value)}
                placeholder="Опишите состояние автомобиля и необходимые работы"
                rows={4}
              />
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>Услуга и стоимость</h3>

          <div className="form-grid">
            <label>
              Услуга
              <select
                value={form.service}
                onChange={(e) => updateField("service", e.target.value)}
              >
                <option>Полировка кузова</option>
                <option>Химчистка салона</option>
                <option>Керамическое покрытие</option>
                <option>Детейлинг-мойка</option>
                <option>Защитная плёнка</option>
                <option>Комплексный детейлинг</option>
              </select>
            </label>

            <label>
              Стоимость, ₽
              <input
                required
                type="number"
                min="1"
                value={form.estimatedPrice}
                onChange={(e) =>
                  updateField("estimatedPrice", Number(e.target.value))
                }
              />
            </label>

            <label>
              Длительность, часов
              <input
                required
                type="number"
                min="1"
                value={form.duration}
                onChange={(e) =>
                  updateField("duration", Number(e.target.value))
                }
              />
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>Дата и время записи</h3>

          <div className="form-grid">
            <label>
              Дата
              <input
                required
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.appointmentDate}
                onChange={(e) =>
                  updateField("appointmentDate", e.target.value)
                }
              />
            </label>

            <label>
              Время
              <input
                required
                type="time"
                value={form.appointmentTime}
                onChange={(e) =>
                  updateField("appointmentTime", e.target.value)
                }
              />
            </label>
          </div>
        </div>

        <label className="website-booking-option">
          <input
            type="checkbox"
            checked={form.isWebsiteBooking}
            onChange={(e) =>
              updateField("isWebsiteBooking", e.target.checked)
            }
          />
          <span>
            Онлайн-запись — применить скидку 10%
          </span>
        </label>

        <div className="form-summary">
          <span>Стоимость с учётом скидки:</span>
          <strong>
            {(
              form.estimatedPrice *
              (form.isWebsiteBooking ? 0.9 : 1)
            ).toLocaleString("ru-RU")}{" "}
            ₽
          </strong>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="cancel-form-button"
            onClick={() => navigate("/bookings")}
          >
            Отмена
          </button>

          <button type="submit" className="submit-form-button">
            Создать запись
          </button>
        </div>
      </form>
    </div>
  );
}