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

// function toggleHeart(x) {
//     x.classList.toggle("active");
// }


// Load JSON file
fetch("product.json")
  .then(res => res.json())
  .then(products => {
    const container = document.getElementById("product-container");

    products.forEach(p => {
      container.innerHTML += `
        <div class="product-card">
          <span class="heart" onclick="toggleHeart(this)">&#9825;</span>

          <img src="${p.image}" alt="${p.title}">
          
          <h3>${p.title}</h3>

          <div>
            <span class="price">$${p.price}</span>
            <span class="old-price">$${p.oldPrice}</span>
          </div>

          <div class="rating">⭐ ${p.rating} (${p.reviews})</div>

          <button class="add-btn">Add to cart</button>
        </div>
      `;
    });
  });

// Heart Toggle
function toggleHeart(el) {
  el.classList.toggle("active");
  el.innerHTML = el.classList.contains("active") ? "&#10084;" : "&#9825;";
}



