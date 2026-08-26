import { useGetEmployeesQuery } from "./services/employeesApi";

import "./App.css";

function App() {
  const { data: employees = [], isLoading, isError } = useGetEmployeesQuery();

  return (
    <>
      <section id="center">
        <div>
          <h1>Employees</h1>
          {isLoading && <p>Loading employees...</p>}
          {isError && (
            <p>
              Unable to load employees. Start the API with <code>npm run server</code>.
            </p>
          )}
          {!isLoading && !isError && (
            <ul>
              {employees.map((employee) => (
                <li key={employee.id}>{employee.name}</li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

export default App;
