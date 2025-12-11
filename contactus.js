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


// ------- LOGIN POPUP -------
const loginPopup = document.getElementById("loginPopup");
const personIcon = document.querySelector(".bi-person-circle");
const closeLogin = document.getElementById("closeLogin");
const createBtn = document.getElementById("createBtn");
const agreeCheck = document.getElementById("agreeCheck");
const successMsg = document.getElementById("successMsg");

// Open popup
personIcon.onclick = () => {
  loginPopup.style.display = "flex";
};

// Close popup
closeLogin.onclick = () => {
  loginPopup.style.display = "none";
  successMsg.innerText = "";
  createBtn.classList.remove("red");
};

// Clicking black area closes popup
loginPopup.onclick = (e) => {
  if (e.target === loginPopup) {
    loginPopup.style.display = "none";
    successMsg.innerText = "";
    createBtn.classList.remove("red");
  }
};

// Create Account button
createBtn.onclick = () => {
  createBtn.classList.add("red");
  successMsg.innerText = "Login Successful! 🎉";
};

