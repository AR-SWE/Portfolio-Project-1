const navbar = document.getElementById("navbar");
const links = document.querySelectorAll("nav a");
const year = document.getElementById("year");
const date = new Date();

function openSidebar(){
    navbar.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeSidebar(){
    navbar.classList.remove("show");
    document.body.style.overflow = "hidden";
}

links.forEach(link => link.addEventListener("click", 
    () => closeSidebar()
));

document.getElementById("Btn").addEventListener("click", 
    event => event.preventDefault()
);

year.textContent = date.getFullYear();