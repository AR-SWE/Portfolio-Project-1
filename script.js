const navbar = document.getElementById("navbar");
const links = document.querySelectorAll("nav a");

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