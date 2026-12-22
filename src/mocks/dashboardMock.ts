export interface DashboardStat {
  id: number;
  title: string;
  value: string;
  description: string;
}

export interface RecentBooking {
  id: number;
  carModel: string;
  clientName: string;
  service: string;
  status: string;
}

export interface EmployeeWorkload {
  id: number;
  name: string;
  service: string;
  workload: number;
}

export interface DashboardData {
  stats: DashboardStat[];
  recentBookings: RecentBooking[];
  employees: EmployeeWorkload[];
}

export function getDashboardMock(): Promise<DashboardData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: [
          {
            id: 1,
            title: "Новые записи",
            value: "12",
            description: "Ожидают обработки",
          },
          {
            id: 2,
            title: "Автомобили в работе",
            value: "5",
            description: "Сейчас в детейлинге",
          },
          {
            id: 3,
            title: "Завершённые заказы",
            value: "48",
            description: "За выбранный период",
          },
          {
            id: 4,
            title: "Выручка",
            value: "284 500 ₽",
            description: "За выбранный период",
          },
        ],
        recentBookings: [
          {
            id: 1001,
            carModel: "BMW 5 Series",
            clientName: "Иван Петров",
            service: "Полировка кузова",
            status: "Новая",
          },
          {
            id: 1002,
            carModel: "Mercedes-Benz E-Class",
            clientName: "Алексей Смирнов",
            service: "Химчистка салона",
            status: "Подтверждена",
          },
          {
            id: 1003,
            carModel: "Porsche Macan",
            clientName: "Мария Иванова",
            service: "Керамическое покрытие",
            status: "В работе",
          },
        ],
        employees: [
          {
            id: 1,
            name: "Александр",
            service: "Полировка",
            workload: 80,
          },
          {
            id: 2,
            name: "Дмитрий",
            service: "Химчистка",
            workload: 55,
          },
          {
            id: 3,
            name: "Максим",
            service: "Керамика",
            workload: 35,
          },
        ],
      });
    }, 800);
  });
}
