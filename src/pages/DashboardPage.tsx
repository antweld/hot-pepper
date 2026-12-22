import { useEffect, useState } from "react";
import {
  getDashboardMock,
  type DashboardData,
} from "../mocks/dashboardMock";

import StatsGrid from "../components/StatsGrid";
import RecentBookings from "../components/RecentBookings";
import EmployeeWorkload from "../components/EmployeeWorkload";

import { Flame, Plus } from "lucide-react";
import { NavLink } from "react-router-dom";

function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    getDashboardMock()
      .then((result) => {
        if (isActive) {
          setData(result);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isActive) {
          setError("Не удалось загрузить данные.");
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <>
      <header className="header">
        <div>
          <span className="breadcrumb">ГОРЯЧИЙ ПЕРЕЦ /</span>
          <h1>Главная панель</h1>
        </div>
        <div className="header-date">Система управления</div>
      </header>

      <main className="content">
        <div className="welcome">
          <div>
            <span className="orange-label">ПАНЕЛЬ УПРАВЛЕНИЯ</span>
            <h2>Добро пожаловать!</h2>
            <p>
              Здесь отображается всё самое важное о работе
              детейлинг-центра.
            </p>
          </div>

          <div className="welcome-icon">
            <Flame size={65} />
          </div>
        </div>

        {loading && (
          <div className="panel loading-state">
            <p>Загрузка...</p>
          </div>
        )}

        {error && (
          <div className="panel error-state">
            <p>{error}</p>
          </div>
        )}

        {data && !loading && !error && (
          <>
            <div className="section-heading">
              <div>
                <h2>Общая статистика</h2>
                <p>Основные показатели центра</p>
              </div>
              <span className="period-button">Последние 30 дней</span>
            </div>

            <StatsGrid stats={data.stats} />

            <div className="dashboard-grid">
              <RecentBookings bookings={data.recentBookings} />
              <EmployeeWorkload employees={data.employees} />
            </div>

            <section className="quick-actions">
              <div>
                <h3>Быстрые действия</h3>
                <p>Основные инструменты управления</p>
              </div>

              <NavLink to="/bookings/new" className="primary-button">
                <Plus size={18} />
                Создать запись
              </NavLink>
            </section>
          </>
        )}
      </main>
    </>
  );
}

export default DashboardPage;
