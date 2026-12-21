const music = document.getElementById("musicPlayer");

if (music) {
  music.loop = true;
  music.volume = 0.5;
}

function playMusic() {
  if (music) {
    music.play().catch(error => {
      console.log("Unable to play music:", error);
    });
  }
}

function pauseMusic() {
  if (music) {
    music.pause();
  }
}

const products = [
  { id: 1, name: "Ube Pancakes", category: "Pancakes", description: "Ube pancakes with strawberry and blueberries.", price: 180, image: "images/ubepancake.jpg" },
  { id: 2, name: "Cacao Pancakes", category: "Pancakes", description: "Cacao pancakes with chocolate syrup.", price: 150, image: "images/pancakechoc.jpg" },
  { id: 3, name: "Fig Pancakes", category: "Pancakes", description: "Pancakes with figs and powdered sugar.", price: 200, image: "images/background.jpg" },
  { id: 4, name: "Mango Cake", category: "Cakes", description: "Cream cake with mango topping and drip.", price: 850, image: "images/mangocake.jpg" },
  { id: 5, name: "Ube Cake", category: "Cakes", description: "Soft ube cake with ube cream.", price: 800, image: "images/ubecake.jpg" },
  { id: 6, name: "Chocolate Cake", category: "Cakes", description: "Moist chocolate layers with creamy frosting.", price: 750, image: "images/choclatecake.jpg" },
  { id: 7, name: "Mango Cupcakes", category: "Cupcakes & Brownies", description: "Vanilla cupcakes with mango topping (box of 6).", price: 450, image: "images/mangocupcake.jpg" },
  { id: 8, name: "Chocolate Cupcakes", category: "Cupcakes & Brownies", description: "Rich chocolate cupcakes with frosting (box of 6).", price: 420, image: "images/cacaocupcakes.jpg" },
  { id: 9, name: "Fudgy Brownies", category: "Cupcakes & Brownies", description: "Rich, chewy chocolate brownies (box of 6).", price: 280, image: "images/Brownies.jpg" },
  { id: 10, name: "Medium Dessert Box", category: "Dessert Boxes", description: "Brownies, cupcakes, and donuts.", price: 650, image: "images/dessertbox.jpg" },
  { id: 11, name: "Small Dessert Box", category: "Dessert Boxes", description: "A sweet assortment, perfect for sharing.", price: 350, image: "images/smalldessertbox.jpg" },
  { id: 12, name: "Party Package", category: "Dessert Boxes", description: "Dessert sets for small gatherings. Ask us for details.", price: 2500, image: "images/partypackage.jpg" }
];

let cart = [];
let authMode = "signin";

const $ = id => document.getElementById(id);
const peso = n => "₱" + n.toLocaleString("en-PH");

function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function showModal(id) {
  $(id).classList.add("show");
}

function hideModal(id) {
  $(id).classList.remove("show");
}

function renderProducts(category = "All") {
  const list = category === "All" ? products : products.filter(p => p.category === category);

  $("productGrid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image" style="background-image:url('${p.image}')"></div>
      <div class="product-body">
        <span class="product-meta">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-bottom">
          <span class="price">${peso(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">＋ Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function updateCartCount() {
  $("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function addToCart(id) {
  if (!localStorage.getItem("durdasUser")) {
    alert("Please log in first before adding products to your cart.");
    openAuth();
    return;
  }

  const item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ id, qty: 1 });
  updateCartCount();
  toast("Added to your cart!");
}

function renderCart() {
  const target = $("cartItems");

  if (!cart.length) {
    target.innerHTML = "<p>Your cart is empty. Add something sweet!</p>";
    $("cartTotal").textContent = peso(0);
    return;
  }

  target.innerHTML = cart.map(i => {
    const p = products.find(x => x.id === i.id);

    return `
      <div class="cart-line">
        <div>
          <b>${p.name}</b>
          <small>${peso(p.price)} each</small>
        </div>
        <div class="qty-controls">
          <button data-minus="${p.id}">−</button>
          <span>${i.qty}</span>
          <button data-plus="${p.id}">+</button>
          <button data-remove="${p.id}" aria-label="Remove">×</button>
        </div>
      </div>
    `;
  }).join("");

  $("cartTotal").textContent = peso(cart.reduce((s, i) => s + products.find(p => p.id === i.id).price * i.qty, 0));
}

function total() {
  return cart.reduce((s, i) => s + products.find(p => p.id === i.id).price * i.qty, 0);
}

function setAuthUI() {
  const user = localStorage.getItem("durdasUser");
  $("authButton").textContent = user ? "Sign out" : "Sign in";
  $("userGreeting").textContent = user ? `Hello, ${user}` : "";
}

function openAuth() {
  authMode = "signin";
  $("authTitle").textContent = "Sign in";
  $("authSubmit").textContent = "Continue";
  $("switchAuth").innerHTML = 'New to Durdas? <button type="button">Create an account</button>';
  showModal("authModal");
}

$("productGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (b) addToCart(Number(b.dataset.add));
});

$("categoryTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-category]");
  if (!b) return;

  document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  renderProducts(b.dataset.category);
});

$("openCart").onclick = () => {
  renderCart();
  showModal("cartModal");
};

$("cartItems").addEventListener("click", e => {
  const id = Number(e.target.dataset.plus || e.target.dataset.minus || e.target.dataset.remove);
  if (!id) return;

  const item = cart.find(i => i.id === id);

  if (e.target.dataset.plus) item.qty++;
  if (e.target.dataset.minus) item.qty--;

  if (e.target.dataset.remove || item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCartCount();
  renderCart();
});

$("goCheckout").onclick = () => {
  if (!cart.length) {
    toast("Your cart is empty.");
    return;
  }

  hideModal("cartModal");
  $("checkoutTotal").textContent = peso(total());

  const saved = localStorage.getItem("durdasUser");
  if (saved) $("buyerName").value = saved;

  showModal("checkoutModal");
};

$("authButton").onclick = () => {
  if (localStorage.getItem("durdasUser")) {
    localStorage.removeItem("durdasUser");
    setAuthUI();
    toast("You have signed out.");
  } else {
    openAuth();
  }
};

$("switchAuth").addEventListener("click", () => {
  authMode = authMode === "signin" ? "signup" : "signin";

  $("authTitle").textContent = authMode === "signin" ? "Sign in" : "Create account";
  $("authSubmit").textContent = authMode === "signin" ? "Continue" : "Create account";

  $("switchAuth").innerHTML = authMode === "signin"
    ? 'New to Durdas? <button type="button">Create an account</button>'
    : 'Already registered? <button type="button">Sign in</button>';
});

$("authForm").onsubmit = e => {
  e.preventDefault();

  const email = $("authEmail").value.trim();
  const pass = $("authPassword").value;

  if (authMode === "signup") {
    localStorage.setItem("durdasAccount", JSON.stringify({ email, password: pass }));
    localStorage.setItem("durdasUser", email.split("@")[0]);
    toast("Demo account created!");
  } else {
    const account = JSON.parse(localStorage.getItem("durdasAccount") || "null");

    if (account && (account.email !== email || account.password !== pass)) {
      toast("Email or password does not match.");
      return;
    }

    localStorage.setItem("durdasUser", email.split("@")[0]);
    toast("Welcome back!");
  }

  setAuthUI();
  hideModal("authModal");
  $("authForm").reset();
};

$("checkoutForm").onsubmit = e => {
  e.preventDefault();

  if (!cart.length) {
    toast("Your cart is empty.");
    return;
  }

  const order = {
    id: "DD" + Date.now().toString().slice(-6),
    name: $("buyerName").value,
    address: $("buyerAddress").value,
    phone: $("buyerPhone").value,
    payment: document.querySelector('input[name="payment"]:checked').value,
    total: total(),
    items: cart,
    notes: $("orderNotes").value,
    date: new Date().toLocaleString()
  };

  const orders = JSON.parse(localStorage.getItem("durdasOrders") || "[]");
  orders.push(order);
  localStorage.setItem("durdasOrders", JSON.stringify(orders));

  cart = [];
  updateCartCount();
  hideModal("checkoutModal");
  $("checkoutForm").reset();
  toast(`Order ${order.id} saved on this device. The shop must confirm it.`);
};

$("contactForm").onsubmit = e => {
  e.preventDefault();
  toast("Message prepared! Connect a backend or email service to receive messages.");
  e.target.reset();
};

document.querySelectorAll("[data-close]").forEach(b => {
  b.onclick = () => hideModal(b.dataset.close);
});

document.querySelectorAll(".modal-backdrop").forEach(m => {
  m.addEventListener("click", e => {
    if (e.target === m) hideModal(m.id);
  });
});

$("menuToggle").onclick = () => $("mainNav").classList.toggle("open");

$("mainNav").querySelectorAll("a").forEach(a => {
  a.onclick = () => $("mainNav").classList.remove("open");
});

renderProducts();
setAuthUI();