import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Users,
  ChartNoAxesCombined,
  Wallet,
  Settings,
  Search,
  Bell,
  Plus,
  CarFront,
  Clock,
  TrendingUp,
  CircleDollarSign,
  Wrench,
  ChevronRight,
  Flame
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom";

import NewBookingPage from "./pages/NewBookingPage";

import BookingsPage from "./pages/BookingsPage";

function Sidebar() {
  const menu = [
    { title: "Главная", path: "/", icon: LayoutDashboard },
    { title: "Записи", path: "/bookings", icon: CalendarDays },
    { title: "Заказы", path: "/orders", icon: ClipboardList },
    { title: "Клиенты", path: "/clients", icon: Users },
    { title: "Аналитика", path: "/analytics", icon: ChartNoAxesCombined },
    { title: "Моя зарплата", path: "/employee", icon: Wallet },
  ];

  return (
    <aside className="sidebar">

      <div className="logo">
        <div className="logo-icon">
          <Flame size={25} />
        </div>

        <div>
          <h2>ГОРЯЧИЙ ПЕРЕЦ</h2>
          <span>DETAILING CENTER</span>
        </div>
      </div>

      <div className="menu-label">МЕНЮ</div>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-item">
          <Settings size={19} />
          <span>Настройки</span>
        </NavLink>

        <div className="profile">
          <div className="avatar">А</div>

          <div className="profile-info">
            <strong>Администратор</strong>
            <span>Управление центром</span>
          </div>
        </div>
      </div>

    </aside>
  );
}

function Header({ title }: { title: string }) {
  return (
    <header className="header">

      <div>
        <span className="breadcrumb">ГОРЯЧИЙ ПЕРЕЦ /</span>
        <h1>{title}</h1>
      </div>

      <div className="header-right">
        <button className="icon-button">
          <Search size={19} />
        </button>

        <button className="icon-button notification">
          <Bell size={19} />
          <span></span>
        </button>

        <div className="header-date">
          Система управления
        </div>
      </div>

    </header>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon
}: {
  title: string;
  value: string;
  description: string;
  icon: typeof CarFront;
}) {
  return (
    <div className="stat-card">

      <div className="stat-top">
        <span>{title}</span>

        <div className="stat-icon">
          <Icon size={21} />
        </div>
      </div>

      <h2>{value}</h2>

      <p>{description}</p>

    </div>
  );
}

function Dashboard() {
  return (
    <>
      <Header title="Главная панель" />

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

        <div className="section-heading">
          <div>
            <h2>Общая статистика</h2>
            <p>Основные показатели центра</p>
          </div>

          <button className="period-button">
            Последние 30 дней
          </button>
        </div>

        <div className="stats-grid">

          <StatCard
            title="Новые записи"
            value="12"
            description="Ожидают обработки"
            icon={CalendarDays}
          />

          <StatCard
            title="Автомобили в работе"
            value="5"
            description="Сейчас в детейлинге"
            icon={CarFront}
          />

          <StatCard
            title="Завершённые заказы"
            value="48"
            description="За выбранный период"
            icon={Wrench}
          />

          <StatCard
            title="Выручка"
            value="284 500 ₽"
            description="За выбранный период"
            icon={CircleDollarSign}
          />

        </div>

        <div className="dashboard-grid">

          <section className="panel">

            <div className="panel-heading">
              <div>
                <h3>Последние записи</h3>
                <p>Недавно созданные заявки</p>
              </div>

              <NavLink to="/bookings" className="text-link">
                Все записи <ChevronRight size={16} />
              </NavLink>
            </div>

            <div className="booking-list">

              <div className="booking-row">
                <div className="car-icon">
                  <CarFront />
                </div>

                <div className="booking-info">
                  <strong>BMW 5 Series</strong>
                  <span>Александр · Полировка кузова</span>
                </div>

                <div className="booking-status new">
                  Новая
                </div>
              </div>

              <div className="booking-row">
                <div className="car-icon">
                  <CarFront />
                </div>

                <div className="booking-info">
                  <strong>Mercedes-Benz E-Class</strong>
                  <span>Дмитрий · Химчистка салона</span>
                </div>

                <div className="booking-status confirmed">
                  Подтверждена
                </div>
              </div>

              <div className="booking-row">
                <div className="car-icon">
                  <CarFront />
                </div>

                <div className="booking-info">
                  <strong>Toyota Camry</strong>
                  <span>Максим · Керамическое покрытие</span>
                </div>

                <div className="booking-status progress">
                  В работе
                </div>
              </div>

            </div>

          </section>

          <section className="panel">

            <div className="panel-heading">
              <div>
                <h3>Загруженность</h3>
                <p>Работа сотрудников</p>
              </div>
            </div>

            <div className="workload">

              <div className="workload-item">
                <div>
                  <strong>Алексей</strong>
                  <span>Полировка</span>
                </div>
                <b>80%</b>
              </div>

              <div className="progress-bar">
                <div style={{ width: "80%" }} />
              </div>

              <div className="workload-item">
                <div>
                  <strong>Дмитрий</strong>
                  <span>Химчистка</span>
                </div>
                <b>55%</b>
              </div>

              <div className="progress-bar">
                <div style={{ width: "55%" }} />
              </div>

              <div className="workload-item">
                <div>
                  <strong>Максим</strong>
                  <span>Керамика</span>
                </div>
                <b>35%</b>
              </div>

              <div className="progress-bar">
                <div style={{ width: "35%" }} />
              </div>

            </div>

          </section>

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

      </main>
    </>
  );
}

function SimplePage({ title }: { title: string }) {
  return (
    <>
      <Header title={title} />

      <main className="content">
        <div className="panel empty-page">
          <Flame size={45} />
          <h2>{title}</h2>
          <p>Раздел подготовлен к дальнейшей разработке.</p>
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>

      <div className="app-layout">

        <Sidebar />

        <div className="main-area">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/bookings/new" element={<NewBookingPage />} />
            <Route path="/orders" element={<SimplePage title="Заказы" />} />
            <Route path="/clients" element={<SimplePage title="Клиенты" />} />
            <Route path="/analytics" element={<SimplePage title="Аналитика" />} />
            <Route path="/employee" element={<SimplePage title="Личный кабинет сотрудника" />} />
            <Route path="/settings" element={<SimplePage title="Настройки" />} />
            <Route path="*" element={<SimplePage title="Страница не найдена" />} />
          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;