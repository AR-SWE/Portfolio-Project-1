const navbar = document.getElementById("navbar");
const links = document.querySelectorAll("nav a");
const year = document.getElementById("year");
const date = new Date();

function openSidebar(){
    navbar.classList.add("show");
}

function closeSidebar(){
    navbar.classList.remove("show");
}

links.forEach(link => link.addEventListener("click", 
    () => closeSidebar()
));

document.getElementById("Btn").addEventListener("click", 
    event => event.preventDefault()
);

year.textContent = date.getFullYear();