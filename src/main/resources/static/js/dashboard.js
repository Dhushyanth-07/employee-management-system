const API_URL = "http://localhost:8080/employees";

document.addEventListener("DOMContentLoaded", loadDashboard);

async function loadDashboard() {

    try {

        const response = await fetch(API_URL);

        const employees = await response.json();

        updateCards(employees);

        createDepartmentChart(employees);

        loadTopPaidEmployees(employees);

    } catch (error) {

        console.error("Error :", error);

    }

}

/* ===========================
   Dashboard Cards
=========================== */

function updateCards(employees) {

    document.getElementById("totalEmployee").textContent =
        employees.length;

    const departments =
        [...new Set(employees.map(emp => emp.department))];

    document.getElementById("departmentCount").textContent =
        departments.length;

    const totalSalary =
        employees.reduce((sum, emp) => sum + emp.salary, 0);

    const averageSalary =
        employees.length === 0 ? 0 :
        Math.round(totalSalary / employees.length);

    document.getElementById("averageSalary").textContent =
        "₹" + averageSalary.toLocaleString();

    const highestSalary =
        employees.length === 0 ? 0 :
        Math.max(...employees.map(emp => emp.salary));

    document.getElementById("highestSalary").textContent =
        "₹" + highestSalary.toLocaleString();

}

/* ===========================
   Department Chart
=========================== */

function createDepartmentChart(employees) {

    const departmentMap = {};

    employees.forEach(emp => {

        if (departmentMap[emp.department]) {

            departmentMap[emp.department]++;

        } else {

            departmentMap[emp.department] = 1;

        }

    });

    const labels = Object.keys(departmentMap);

    const values = Object.values(departmentMap);

    new Chart(

        document.getElementById("departmentChart"),

        {

            type: "bar",

            data: {

                labels: labels,

                datasets: [

                    {

                        label: "Employees",

                        data: values,

                        backgroundColor: "#2563EB",

                        borderRadius: 8

                    }

                ]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        display: false

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {

                            stepSize: 1

                        }

                    }

                }

            }

        }

    );

}

/* ===========================
   Top Paid Employees
=========================== */

function loadTopPaidEmployees(employees) {

    const container =
        document.getElementById("topPaidList");

    container.innerHTML = "";

    employees
        .sort((a, b) => b.salary - a.salary)
        .slice(0, 5)
        .forEach(employee => {

            container.innerHTML +=

                `
                <div class="employee-item">

                    <div>

                        <div class="employee-name">

                            ${employee.name}

                        </div>

                        <small>

                            ${employee.department}

                        </small>

                    </div>

                    <div class="employee-salary">

                        ₹${employee.salary.toLocaleString()}

                    </div>

                </div>
                `;

        });

}