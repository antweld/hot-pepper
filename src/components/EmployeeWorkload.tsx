import type { EmployeeWorkload as EmployeeWorkloadType } from "../mocks/dashboardMock";

interface EmployeeWorkloadProps {
  employees: EmployeeWorkloadType[];
}

function EmployeeWorkload({ employees }: EmployeeWorkloadProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Загруженность</h3>
          <p>Работа сотрудников</p>
        </div>
      </div>

      <div className="workload">
        {employees.map((employee) => (
          <div key={employee.id}>
            <div className="workload-item">
              <div>
                <strong>{employee.name}</strong>
                <span>{employee.service}</span>
              </div>
              <b>{employee.workload}%</b>
            </div>

            <div className="progress-bar">
              <div
                style={{ width: `${employee.workload}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EmployeeWorkload;
