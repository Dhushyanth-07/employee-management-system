const darkMode = document.getElementById("darkMode");

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

darkMode.checked=true;

}

darkMode.addEventListener("change",()=>{

if(darkMode.checked){

document.body.classList.add("dark");

localStorage.setItem("theme","dark");

}

else{

document.body.classList.remove("dark");

localStorage.setItem("theme","light");

}

});