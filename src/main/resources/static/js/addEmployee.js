const API_URL = "http://localhost:8080/employees";

const form = document.getElementById("employeeForm");
const toast = document.getElementById("toast");

form.addEventListener("submit", saveEmployee);

async function saveEmployee(event){

    event.preventDefault();

    const employee={

        name:document.getElementById("name").value.trim(),

        email:document.getElementById("email").value.trim(),

        department:document.getElementById("department").value,

        salary:Number(document.getElementById("salary").value)

    };

    try{

        const response=await fetch(API_URL,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(employee)

        });

        if(!response.ok){

            throw new Error("Unable to save employee");

        }

        showToast("Employee Added Successfully");

        form.reset();

        setTimeout(()=>{

            window.location.href="employees.html";

        },1500);

    }

    catch(error){

        showToast("Failed to Add Employee");

        console.error(error);

    }

}

function showToast(message){

    toast.innerText=message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}