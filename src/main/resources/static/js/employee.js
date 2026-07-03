// =======================================
// Employee Management
// =======================================

const API_URL = "http://localhost:8080/employees";

const tableBody = document.getElementById("employeeTable");
const searchBox = document.getElementById("search");

const deleteModal = document.getElementById("deleteModal");
const cancelBtn = document.querySelector(".cancel-btn");
const confirmDeleteBtn = document.querySelector(".confirm-delete");

const toast = document.getElementById("toast");

let deleteId = null;

// =======================================
// Load Employees
// =======================================

document.addEventListener("DOMContentLoaded", loadEmployees);

async function loadEmployees(){

    try{

        const response = await fetch(API_URL);

        const employees = await response.json();

        displayEmployees(employees);

    }

    catch(error){

        console.error(error);

    }

}

// =======================================
// Display Employees
// =======================================

function displayEmployees(employees){

    tableBody.innerHTML = "";

    if(employees.length === 0){

        tableBody.innerHTML =

        `
        <tr>

            <td colspan="7" class="empty">

                No Employees Found

            </td>

        </tr>
        `;

        return;

    }

    employees.forEach(employee=>{

        tableBody.innerHTML +=

        `
        <tr>

            <td>${employee.id}</td>

            <td>${employee.name}</td>

            <td>${employee.email}</td>

            <td>${employee.department}</td>

            <td>₹${employee.salary.toLocaleString()}</td>

            <td>

                <span class="badge">

                    Active

                </span>

            </td>

            <td>

                <div class="action-buttons">

                    <button
                    class="edit-btn"
                    onclick="editEmployee(${employee.id})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                    class="delete-btn"
                    onclick="openDeleteModal(${employee.id})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// =======================================
// Search Employee
// =======================================

searchBox.addEventListener("keyup", searchEmployee);

async function searchEmployee(){

    const keyword = searchBox.value.trim();

    if(keyword===""){

        loadEmployees();

        return;

    }

    const response = await fetch(

        `${API_URL}/search?name=${keyword}`

    );

    const employees = await response.json();

    displayEmployees(employees);

}

// =======================================
// Edit
// =======================================

function editEmployee(id){

    window.location.href=`edit-employee.html?id=${id}`;

}

// =======================================
// Delete Modal
// =======================================

function openDeleteModal(id){

    deleteId=id;

    deleteModal.style.display="flex";

}

cancelBtn.onclick=()=>{

    deleteModal.style.display="none";

};

// =======================================
// Delete Employee
// =======================================

confirmDeleteBtn.onclick=async()=>{

    try{

        await fetch(`${API_URL}/${deleteId}`,{

            method:"DELETE"

        });

        deleteModal.style.display="none";

        showToast("Employee Deleted Successfully");

        loadEmployees();

    }

    catch(error){

        console.error(error);

    }

};

// =======================================
// Toast
// =======================================

function showToast(message){

    toast.innerText=message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// =======================================
// Close Modal
// =======================================

window.onclick=function(event){

    if(event.target===deleteModal){

        deleteModal.style.display="none";

    }

}