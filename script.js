
function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}

function toggleSubmenu(e, id) {
    e.preventDefault();
    let submenu = document.getElementById(id);
    submenu.style.display = submenu.style.display === "flex" ? "none" : "flex";
    e.target.classList.toggle("open");
}  
 

