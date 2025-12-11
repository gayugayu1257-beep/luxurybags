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

 document.getElementById("sortBtn").addEventListener("click", function () {
    const menu = document.getElementById("sortMenu");

    if (menu.style.display === "block") {
        menu.style.display = "none";
        this.innerHTML = "Best Sellers ▼";
    } else {
        menu.style.display = "block";
        this.innerHTML = "Best Sellers ▲";
    }
});


    document.querySelectorAll(".heart").forEach(h => {
        h.addEventListener("click", () => {
            h.classList.toggle("active");
        });
    });


    