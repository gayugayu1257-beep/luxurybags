let openMenu = document.getElementById("openMenu");
let closeMenu = document.getElementById("closeMenu");
let sideMenu = document.getElementById("sideMenu");
let overlay = document.getElementById("overlay");

openMenu.onclick = function () {
    sideMenu.style.left = "0";
    overlay.style.display = "block";
};

closeMenu.onclick = function () {
    sideMenu.style.left = "-250px";
    overlay.style.display = "none";
};

overlay.onclick = function () {
    sideMenu.style.left = "-250px";
    overlay.style.display = "none";
};
