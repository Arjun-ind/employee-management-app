
import { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    const savedEmployees = localStorage.getItem("employees");

    this.state = {
      employees: savedEmployees
        ? JSON.parse(savedEmployees)
        : [
            { id: 1, name: "Arun", department: "IT", salary: 50000 },
            { id: 2, name: "Rahul", department: "HR", salary: 30000 },
            { id: 3, name: "John", department: "IT", salary: 18400 },
            { id: 4, name: "David", department: "Finance", salary: 20000 },
            { id: 5, name: "Akhil", department: "HR", salary: 12000 },
            { id: 6, name: "Priya", department: "Finance", salary: 35000 },
            { id: 7, name: "Sneha", department: "IT", salary: 42000 },
            { id: 8, name: "Vishnu", department: "HR", salary: 25000 },
            { id: 9, name: "Meera", department: "Finance", salary: 28000 },
            { id: 10, name: "Kiran", department: "IT", salary: 32000 },
          ],

      searchInput: "",
      selectedDepartment: "All",
      sortOrder: "DESC",
      showForm: false,
      employeeName: "",
      employeeDepartment: "",
      employeeSalary: "",
      editingEmployeeId: null,
    };
  }

  saveEmployees = () => {
    localStorage.setItem(
      "employees",
      JSON.stringify(this.state.employees)
    );
  };

  searchInputValue = (event) => {
    this.setState({
      searchInput: event.target.value,
    });
  };

  departmentChange = (event) => {
    this.setState({
      selectedDepartment: event.target.value,
    });
  };

  sortEmployees = (event) => {
    this.setState({
      sortOrder: event.target.value,
    });
  };

  showAddForm = () => {
    this.setState({
      showForm: true,
      editingEmployeeId: null,
      employeeName: "",
      employeeDepartment: "",
      employeeSalary: "",
    });
  };

  employeeNameChange = (event) => {
    this.setState({
      employeeName: event.target.value,
    });
  };

  employeeDepartmentChange = (event) => {
    this.setState({
      employeeDepartment: event.target.value,
    });
  };

  employeeSalaryChange = (event) => {
    this.setState({
      employeeSalary: event.target.value,
    });
  };

  addEmployee = (event) => {
    event.preventDefault();

    const salary = Number(this.state.employeeSalary);
    const name = this.state.employeeName.trim();

    if (name === "") {
      alert("Employee name is required");
      return;
    }

    if (!Number.isFinite(salary) || salary <= 0) {
      alert("Please enter a valid salary greater than zero");
      return;
    }

    if (this.state.editingEmployeeId === null) {
      const newEmployee = {
        id:
          this.state.employees.length > 0
            ? Math.max(
                ...this.state.employees.map(
                  (employee) => employee.id
                )
              ) + 1
            : 1,
        name,
        department: this.state.employeeDepartment,
        salary,
      };

      this.setState(
        (prevState) => ({
          employees: [...prevState.employees, newEmployee],
          showForm: false,
          employeeName: "",
          employeeDepartment: "",
          employeeSalary: "",
        }),
        this.saveEmployees
      );
    } else {
      const updatedEmployees = this.state.employees.map(
        (employee) => {
          if (
            employee.id === this.state.editingEmployeeId
          ) {
            return {
              ...employee,
              name,
              department: this.state.employeeDepartment,
              salary,
            };
          }

          return employee;
        }
      );

      this.setState(
        {
          employees: updatedEmployees,
          editingEmployeeId: null,
          showForm: false,
          employeeName: "",
          employeeDepartment: "",
          employeeSalary: "",
        },
        this.saveEmployees
      );
    }
  };

  editEmployee = (id) => {
    const selectedEmployee = this.state.employees.find(
      (employee) => employee.id === id
    );

    if (!selectedEmployee) return;

    this.setState({
      showForm: true,
      editingEmployeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      employeeDepartment: selectedEmployee.department,
      employeeSalary: String(selectedEmployee.salary),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  cancelForm = () => {
    this.setState({
      employeeName: "",
      employeeDepartment: "",
      employeeSalary: "",
      editingEmployeeId: null,
      showForm: false,
    });
  };

  deleteEmployee = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    const updatedEmployees = this.state.employees.filter(
      (employee) => employee.id !== id
    );

    this.setState(
      {
        employees: updatedEmployees,
      },
      this.saveEmployees
    );
  };

  render() {
    const {
      employees,
      searchInput,
      selectedDepartment,
      sortOrder,
      showForm,
      employeeName,
      employeeDepartment,
      employeeSalary,
    } = this.state;

    // Dashboard calculations

    const totalEmployees = employees.length;

    const totalITEmployees = employees.filter(
      (employee) => employee.department === "IT"
    ).length;

    const totalHrEmployees = employees.filter(
      (employee) => employee.department === "HR"
    ).length;

    const totalFinanceEmployees = employees.filter(
      (employee) => employee.department === "Finance"
    ).length;

    const totalSalary = employees.reduce(
      (acc, employee) => acc + employee.salary,
      0
    );

    const averageSalary =
      employees.length > 0
        ? totalSalary / employees.length
        : 0;

    // Search and department filtering

    const filteredEmployees = employees.filter((employee) => {
      return (
        employee.name
          .toLowerCase()
          .includes(searchInput.toLowerCase()) &&
        (selectedDepartment === "All" ||
          employee.department === selectedDepartment)
      );
    });

    // Salary sorting

    const sortedEmployees = [...filteredEmployees].sort(
      (a, b) => {
        if (sortOrder === "ASC") {
          return a.salary - b.salary;
        }

        return b.salary - a.salary;
      }
    );

    return (
      <div className="app-container">
        {/* Dashboard Header */}

        <div className="dashboard-header">
          <div className="header-title">
            <h1>Employee Management</h1>
            <p>Manage your employees</p>
          </div>

          <button
            className="addEmployees"
            onClick={this.showAddForm}
          >
            Add Employees
          </button>
        </div>

        {/* Add and Edit Employee Form */}

        {showForm && (
          <form
            className="employee-form"
            onSubmit={this.addEmployee}
          >
            <h2>
              {this.state.editingEmployeeId === null
                ? "Add New Employee"
                : "Edit Employee"}
            </h2>

            <label htmlFor="name">Employee Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter employee name"
              value={employeeName}
              onChange={this.employeeNameChange}
              required
            />

            <label htmlFor="department">Department</label>

            <select
              id="department"
              name="department"
              value={employeeDepartment}
              onChange={this.employeeDepartmentChange}
              required
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>

            <label htmlFor="salary">Salary</label>

            <input
              type="number"
              id="salary"
              name="salary"
              placeholder="Enter salary"
              value={employeeSalary}
              onChange={this.employeeSalaryChange}
              min="1"
              required
            />

            <button type="submit">Save Employee</button>

            <button
              type="button"
              onClick={this.cancelForm}
            >
              Cancel
            </button>
          </form>
        )}

        {/* Dashboard Statistics */}

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p>{totalEmployees}</p>
          </div>

          <div className="stat-card">
            <h3>IT Employees</h3>
            <p>{totalITEmployees}</p>
          </div>

          <div className="stat-card">
            <h3>HR Employees</h3>
            <p>{totalHrEmployees}</p>
          </div>

          <div className="stat-card">
            <h3>Finance Employees</h3>
            <p>{totalFinanceEmployees}</p>
          </div>

          <div className="stat-card">
            <h3>Average Salary</h3>
            <p>
              ₹{Math.round(averageSalary).toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        {/* Search and Filters */}

        <div className="filter-toolbar">
          <input
            type="text"
            onChange={this.searchInputValue}
            value={searchInput}
            placeholder="Search Employees By Name..."
          />

          <select
            onChange={this.departmentChange}
            value={selectedDepartment}
          >
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>

          <select
            value={sortOrder}
            onChange={this.sortEmployees}
          >
            <option value="DESC">Descending</option>
            <option value="ASC">Ascending</option>
          </select>
        </div>

        {/* Employee Count */}

        <p className="countOfEmployees">
          Showing {sortedEmployees.length}
        </p>

        {/* Mobile Employee Cards */}

        <div className="mobile-employee-list">
          {sortedEmployees.length > 0 ? (
            sortedEmployees.map((employee) => (
              <div
                className="mobile-employee-card"
                key={employee.id}
              >
                <div className="mobile-card-header">
                  <h3>{employee.name}</h3>
                  <span>#{employee.id}</span>
                </div>

                <p>
                  <strong>Department:</strong>{" "}
                  {employee.department}
                </p>

                <p>
                  <strong>Salary:</strong>{" "}
                  ₹{employee.salary.toLocaleString("en-IN")}
                </p>

                <div className="mobile-card-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() =>
                      this.editEmployee(employee.id)
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() =>
                      this.deleteEmployee(employee.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No Employees Found</p>
          )}
        </div>

        {/* Desktop Employee Table */}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {sortedEmployees.length > 0 ? (
                sortedEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.name}</td>
                    <td>{employee.department}</td>
                    <td>
                      ₹{employee.salary.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() =>
                          this.editEmployee(employee.id)
                        }
                      >
                        Edit
                      </button>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() =>
                          this.deleteEmployee(employee.id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">No Employees Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}

export default App;


