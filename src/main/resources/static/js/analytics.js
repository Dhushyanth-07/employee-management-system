const API_URL = "http://localhost:8080/employees";

document.addEventListener("DOMContentLoaded", loadAnalytics);

async function loadAnalytics() {

    try {

        const response = await fetch(API_URL);

        const employees = await response.json();

        updateCards(employees);

        createDepartmentChart(employees);

        createSalaryChart(employees);

        loadTopEmployees(employees);

    } catch (error) {

        console.error(error);

    }

}

/* ==========================
   Dashboard Cards
========================== */

function updateCards(employees) {

    if (employees.length === 0) {

        return;

    }

    const salaries = employees.map(emp => emp.salary);

    const total = salaries.reduce((a, b) => a + b, 0);

    const average = Math.round(total / salaries.length);

    const highest = Math.max(...salaries);

    const lowest = Math.min(...salaries);

    document.getElementById("totalSalary").textContent =
            "₹" + total.toLocaleString();

    document.getElementById("avgSalary").textContent =
            "₹" + average.toLocaleString();

    document.getElementById("highestSalary").textContent =
            "₹" + highest.toLocaleString();

    document.getElementById("lowestSalary").textContent =
            "₹" + lowest.toLocaleString();

}

/* ==========================
   Department Chart
========================== */

function createDepartmentChart(employees) {

    const departments = {};

    employees.forEach(emp => {

        departments[emp.department] =
            (departments[emp.department] || 0) + 1;

    });

    new Chart(

        document.getElementById("departmentChart"),

        {

            type: "bar",

            data: {

                labels: Object.keys(departments),

                datasets: [

                    {

                        label: "Employees",

                        data: Object.values(departments),

                        backgroundColor: [

                            "#2563EB",

                            "#16A34A",

                            "#F59E0B",

                            "#DC2626",

                            "#7C3AED"

                        ],

                        borderRadius:8

                    }

                ]

            },

            options:{

                responsive:true,

                plugins:{

                    legend:{

                        display:false

                    }

                }

            }

        }

    );

}

/* ==========================
   Salary Distribution
========================== */

function createSalaryChart(employees){

    const salaryGroups = {

        "20k-40k":0,

        "40k-60k":0,

        "60k-80k":0,

        "80k+":0

    };

    employees.forEach(emp=>{

        if(emp.salary<40000){

            salaryGroups["20k-40k"]++;

        }

        else if(emp.salary<60000){

            salaryGroups["40k-60k"]++;

        }

        else if(emp.salary<80000){

            salaryGroups["60k-80k"]++;

        }

        else{

            salaryGroups["80k+"]++;

        }

    });

    new Chart(

        document.getElementById("salaryChart"),

        {

            type:"doughnut",

            data:{

                labels:Object.keys(salaryGroups),

                datasets:[{

                    data:Object.values(salaryGroups),

                    backgroundColor:[

                        "#2563EB",

                        "#22C55E",

                        "#F59E0B",

                        "#DC2626"

                    ]

                }]

            }

        }

    );

}

/* ==========================
   Top Paid Employees
========================== */

function loadTopEmployees(employees){

    const container =

        document.getElementById("topEmployees");

    container.innerHTML="";

    employees

        .sort((a,b)=>b.salary-a.salary)

        .slice(0,5)

        .forEach((employee,index)=>{

            const medal=

                ["🥇","🥈","🥉","4️⃣","5️⃣"][index];

            container.innerHTML+=`

            <div class="employee-item">

                <div>

                    <strong>${medal} ${employee.name}</strong>

                    <br>

                    <small>${employee.department}</small>

                </div>

                <div class="employee-salary">

                    ₹${employee.salary.toLocaleString()}

                </div>

            </div>

            `;

        });

}