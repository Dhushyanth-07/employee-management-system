// ===============================
// Employee API URL
// ===============================

const BASE_URL = "http://localhost:8080/employees";

// ===============================
// API Calls
// ===============================

async function getEmployees() {

    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch employees");
    }

    return await response.json();
}

async function addEmployee(employee) {

    const response = await fetch(BASE_URL, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(employee)

    });

    return await response.json();

}

async function updateEmployee(id, employee) {

    const response = await fetch(`${BASE_URL}/${id}`, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(employee)

    });

    return await response.json();

}

async function deleteEmployee(id) {

    await fetch(`${BASE_URL}/${id}`, {

        method: "DELETE"

    });

}