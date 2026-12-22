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
  Flame,
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  Link,
  useLocation,
} from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import BookingsPage from "./pages/BookingsPage";
import NewBookingPage from "./pages/NewBookingPage";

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
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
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

function Header() {
  const location = useLocation();

  const titles: Record<string, string> = {
    "/": "Главная панель",
    "/bookings": "Записи клиентов",
    "/bookings/new": "Новая запись",
    "/orders": "Заказы",
    "/clients": "Клиенты",
    "/analytics": "Аналитика",
    "/employee": "Моя зарплата",
    "/settings": "Настройки",
  };

  const title =
    titles[location.pathname] || "Страница не найдена";

  return (
    <header className="header">
      <div>
        <span className="breadcrumb">ГОРЯЧИЙ ПЕРЕЦ /</span>
        <h1>{title}</h1>
      </div>

      <div className="header-right">
        <button className="icon-button" aria-label="Поиск">
          <Search size={19} />
        </button>

        <button
          className="icon-button notification"
          aria-label="Уведомления"
        >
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

function SimplePage({ title }: { title: string }) {
  return (
    <main className="content">
      <div className="panel empty-page">
        <Flame size={45} />
        <h2>{title}</h2>
        <p>Раздел подготовлен к дальнейшей разработке.</p>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="content">
      <div className="panel empty-page">
        <Flame size={45} />

        <h2>404 — Страница не найдена</h2>

        <p>
          К сожалению, такой страницы не существует.
        </p>

        <Link to="/" className="primary-button">
          Вернуться на главную
        </Link>
      </div>
    </main>
  );
}

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Header />
        <Outlet />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />

          <Route
            path="bookings"
            element={<BookingsPage />}
          />

          <Route
            path="bookings/new"
            element={<NewBookingPage />}
          />

          <Route
            path="orders"
            element={<SimplePage title="Заказы" />}
          />

          <Route
            path="clients"
            element={<SimplePage title="Клиенты" />}
          />

          <Route
            path="analytics"
            element={<SimplePage title="Аналитика" />}
          />

          <Route
            path="employee"
            element={<SimplePage title="Моя зарплата" />}
          />

          <Route
            path="settings"
            element={<SimplePage title="Настройки" />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;