const API_URL = "http://localhost:8080/employees";

const form = document.getElementById("editEmployeeForm");
const toast = document.getElementById("toast");

// =====================================
// Get Employee ID from URL
// =====================================

const params = new URLSearchParams(window.location.search);
const employeeId = params.get("id");

// =====================================
// Load Employee Details
// =====================================

document.addEventListener("DOMContentLoaded", loadEmployee);

async function loadEmployee() {

    try {

        const response = await fetch(`${API_URL}/${employeeId}`);

        if (!response.ok) {

            throw new Error("Employee Not Found");

        }

        const employee = await response.json();

        document.getElementById("employeeId").value = employee.id;
        document.getElementById("name").value = employee.name;
        document.getElementById("email").value = employee.email;
        document.getElementById("department").value = employee.department;
        document.getElementById("salary").value = employee.salary;

    }

    catch (error) {

        alert("Employee Not Found");

        window.location.href = "employees.html";

    }

}

// =====================================
// Update Employee
// =====================================

form.addEventListener("submit", updateEmployee);

async function updateEmployee(event) {

    event.preventDefault();

    const employee = {

        id: employeeId,

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        department: document.getElementById("department").value,

        salary: Number(document.getElementById("salary").value)

    };

    try {

        const response = await fetch(`${API_URL}/${employeeId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(employee)

        });

        if (!response.ok) {

            throw new Error("Update Failed");

        }

        showToast("Employee Updated Successfully");

        setTimeout(() => {

            window.location.href = "employees.html";

        }, 1500);

    }

    catch (error) {

        showToast("Update Failed");

        console.error(error);

    }

}

// =====================================
// Toast
// =====================================

function showToast(message) {

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}