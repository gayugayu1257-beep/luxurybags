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


let index = 0;
const slides = document.querySelectorAll(".slide-img");


function showSlide(i) {
slides.forEach((s) => s.classList.remove("active"));
slides[i].classList.add("active");
}


function nextSlide() {
index = (index + 1) % slides.length;
showSlide(index);
}


function prevSlide() {
index = (index - 1 + slides.length) % slides.length;
showSlide(index);
}


setInterval(nextSlide, 2500);

function toggleHeart(el) {
  el.classList.toggle("active");
}

function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function toggleText() {
      const text = document.getElementById("extraText");
      const btn = document.getElementById("toggleBtn");

      if (text.style.display === "block") {
        text.style.display = "none";
        btn.innerText = "View More";
      } else {
        text.style.display = "block";
        btn.innerText = "View Less";
      }
    }

    
    // CART POPUP - robust version for your page
document.addEventListener("DOMContentLoaded", function () {
  // Try to pick the cart icon inside header first,
  // otherwise fallback to first .bi-cart3 found.
  let cartIcon = document.querySelector("header .bi-cart3") || document.querySelector(".bi-cart3");
  const cartPanel = document.getElementById("cartPanel");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartItemsWrap = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!cartIcon) {
    console.warn("Cart icon (.bi-cart3) not found in DOM. Add <i class='bi bi-cart3'></i> in header.");
    return;
  }
  if (!cartPanel || !cartOverlay || !cartItemsWrap || !cartTotalEl) {
    console.error("Cart panel elements missing. Ensure HTML snippet added before </body>.");
    return;
  }

  // Simple in-memory cart (id, title, price, img, qty)
  let cart = [];

  // UTIL: format money
  function fmt(n){ return "$" + Number(n).toFixed(2); }

  // Open/close
  function openCart(){
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
    cartPanel.setAttribute("aria-hidden", "false");
  }
  function closeCart(){
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
    cartPanel.setAttribute("aria-hidden", "true");
  }

  cartIcon.addEventListener("click", (e) => {
    e.preventDefault();
    openCart();
  });
  cartCloseBtn.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // RENDER cart UI
  function renderCart() {
    cartItemsWrap.innerHTML = "";
    if (cart.length === 0) {
      cartItemsWrap.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
      cartTotalEl.innerText = fmt(0);
      return;
    }

    let total = 0;
    cart.forEach(item => {
      total += item.price * item.qty;

      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";
      itemEl.innerHTML = `
        <img src="${item.img}" alt="${escapeHtml(item.title)}">
        <div class="meta">
          <h4>${escapeHtml(item.title)}</h4>
          <div class="price">${fmt(item.price)}</div>
          <div class="qty-controls">
            <button class="dec" data-id="${item.id}">-</button>
            <span class="qty">${item.qty}</span>
            <button class="inc" data-id="${item.id}">+</button>
            <button class="remove-btn" data-id="${item.id}" title="Remove">🗑️</button>
          </div>
        </div>
      `;
      cartItemsWrap.appendChild(itemEl);
    });

    cartTotalEl.innerText = fmt(total);

    // wire up controls
    cartItemsWrap.querySelectorAll(".inc").forEach(b => {
      b.addEventListener("click", () => changeQty(parseInt(b.dataset.id), 1));
    });
    cartItemsWrap.querySelectorAll(".dec").forEach(b => {
      b.addEventListener("click", () => changeQty(parseInt(b.dataset.id), -1));
    });
    cartItemsWrap.querySelectorAll(".remove-btn").forEach(b => {
      b.addEventListener("click", () => removeItem(parseInt(b.dataset.id)));
    });
  }

  // change qty
  function changeQty(id, delta) {
    const it = cart.find(x => x.id === id);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) removeItem(id);
    renderCart();
  }

  // remove
  function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    renderCart();
  }

  // add item (public function — used by product cards)
  window.addToCart = function(product) {
    // product must be { id, title, price, img }
    if (!product || !product.id) {
      console.error("addToCart: invalid product", product);
      return;
    }
    const found = cart.find(x => x.id === product.id);
    if (found) {
      found.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    renderCart();
    openCart();
  };

  // Checkout button demo (you can replace)
  checkoutBtn.addEventListener("click", function () {
    closeCart();     // close cart side panel
    openCheckout();  // open checkout popup
});


  // initial render
  renderCart();

  // small helper to prevent injection in titles
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // debug helper: show currently selected cart icon in console
  console.log("Cart popup initialized. Click cart icon to open.");
});

let cartSidebar = document.getElementById("cartSidebar");
document.getElementById("openCart").onclick = () => cartSidebar.classList.add("active");
document.getElementById("closeCart").onclick = () => cartSidebar.classList.remove("active");


/* ---------------- CHECKOUT POPUP ---------------- */
let checkoutPopup = document.getElementById("checkoutPopup");
document.getElementById("checkoutBtn").onclick = () => checkoutPopup.style.display = "flex";
document.getElementById("closeCheckout").onclick = () => checkoutPopup.style.display = "none";

/* Steps */
let shipping = document.getElementById("shippingStep");
let delivery = document.getElementById("deliveryStep");
let payment = document.getElementById("paymentStep");
let title = document.getElementById("checkoutStepTitle");

document.getElementById("toDelivery").onclick = () => {
  shipping.style.display="none";
  delivery.style.display="block";
  title.innerHTML="Delivery Options";
};

document.getElementById("toPayment").onclick = () => {
  delivery.style.display="none";
  payment.style.display="block";
  title.innerHTML="Payment Method";
};


/* ---------------- PAYMENT SUCCESS POPUP ---------------- */
let successPopup = document.getElementById("successPopup");

document.getElementById("payNowBtn").onclick = () => {
  checkoutPopup.style.display="none";
  successPopup.style.display="flex";
};

document.getElementById("okSuccess").onclick = () => {
  successPopup.style.display="none";
};


let loginPopup = document.getElementById("loginPopup");
let openLogin = document.getElementById("openLogin");
let closeLogin = document.getElementById("closeLogin");

let createBtn = document.getElementById("createBtn");
let agreeCheck = document.getElementById("agreeCheck");
let successMsg = document.getElementById("successMsg");

/* OPEN POPUP */
openLogin.onclick = () => {
  loginPopup.style.display = "flex";
};

/* CLOSE POPUP */
closeLogin.onclick = () => {
  loginPopup.style.display = "none";
  createBtn.classList.remove("red");
  successMsg.innerText = "";
};

/* CREATE ACCOUNT BUTTON */
createBtn.onclick = () => {
  if (!agreeCheck.checked) {
    successMsg.style.color = "red";
    successMsg.innerText = "Please agree to the terms!";
    return;
  }

  createBtn.classList.add("red");
  successMsg.style.color = "green";
  successMsg.innerText = "Account Created Successfully ✔";
};



   
