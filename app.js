const foods = {
  zinger: {
    name: "Zinger Burger",
    price: 140,
    icon: "🍔",
    rating: "4.8",
    desc: "A well-seasoned, crispy Zinger filled with Tomatoes,<br>onions, Cheddar cheese, lettuce & Special sauce!",
    back: "burgers.html",
    addons: ["tomato", "cheeseaddon", "lettuce"],
  },
  cheese: {
    name: "Cheese Pizza",
    price: 200,
    icon: "🍕",
    rating: "4.7",
    desc: "Hot cheese pizza loaded with mozzarella,<br>fresh tomato sauce, herbs & tasty toppings!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  burger: {
    name: "Burger",
    price: 100,
    icon: "🍔",
    rating: "4.5",
    desc: "Soft bun burger with fresh veggies,<br>cheese slice and yummy special sauce!",
    back: "burgers.html",
    addons: ["tomato", "cheeseaddon", "lettuce"],
  },
  pizza: {
    name: "Pizza",
    price: 100,
    icon: "🍕",
    rating: "4.6",
    desc: "Classic pizza with crispy base,<br>cheese, tomato sauce and Italian seasoning!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  vegpizza: {
    name: "Veg Pizza",
    price: 160,
    icon: "🍕",
    rating: "4.5",
    desc: "Veg pizza with fresh capsicum,<br>tomato, onion and cheese!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  paneerpizza: {
    name: "Paneer Pizza",
    price: 190,
    icon: "🍕",
    rating: "4.7",
    desc: "Soft paneer cubes with spicy sauce,<br>cheese and crispy pizza base!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "onion", "capsicum"],
  },
  cornpizza: {
    name: "Corn Pizza",
    price: 170,
    icon: "🍕",
    rating: "4.6",
    desc: "Sweet corn pizza with mozzarella,<br>tomato sauce and herbs!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  brownie: {
    name: "Brownie",
    price: 90,
    icon: "🍫",
    rating: "4.4",
    desc: "Soft chocolate brownie,<br>rich, sweet and tasty!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  cake: {
    name: "Cake Slice",
    price: 120,
    icon: "🍰",
    rating: "4.5",
    desc: "Creamy cake slice with soft layers,<br>perfect dessert after food!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  icecream: {
    name: "Ice Cream",
    price: 80,
    icon: "🍨",
    rating: "4.6",
    desc: "Cold and creamy ice cream,<br>sweet dessert treat!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  doublecheese: {
    name: "Double Cheese Burger",
    price: 170,
    icon: "🍔",
    rating: "4.8",
    desc: "Double cheese burger with soft bun,<br>loaded cheese and fresh veggies!",
    back: "burgers.html",
    addons: ["cheeseaddon", "tomato", "lettuce"],
  },
  vegburger: {
    name: "Veg Burger",
    price: 90,
    icon: "🍔",
    rating: "4.4",
    desc: "Crispy veg patty burger with mayo,<br>tomato and crunchy lettuce!",
    back: "burgers.html",
    addons: ["tomato", "lettuce", "cheeseaddon"],
  },
  chickenburger: {
    name: "Chicken Burger",
    price: 130,
    icon: "🍔",
    rating: "4.6",
    desc: "Juicy chicken patty burger with cheese,<br>lettuce and special sauce!",
    back: "burgers.html",
    addons: ["cheeseaddon", "lettuce", "onion"],
  },
  eggburger: {
    name: "Egg Burger",
    price: 120,
    icon: "🍔",
    rating: "4.3",
    desc: "Tasty egg burger with soft bun,<br>fresh onion, tomato and mayo!",
    back: "burgers.html",
    addons: ["tomato", "onion", "cheeseaddon"],
  },
  spicyburger: {
    name: "Spicy Burger",
    price: 160,
    icon: "🍔",
    rating: "4.7",
    desc: "Hot spicy burger with chilli sauce,<br>cheese and crunchy veggies!",
    back: "burgers.html",
    addons: ["chilli", "cheeseaddon", "lettuce"],
  },
  margarita: {
    name: "Margherita Pizza",
    price: 150,
    icon: "🍕",
    rating: "4.5",
    desc: "Classic margherita pizza with cheese,<br>tomato sauce and herbs!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  chickenpizza: {
    name: "Chicken Pizza",
    price: 220,
    icon: "🍕",
    rating: "4.8",
    desc: "Chicken pizza loaded with cheese,<br>spicy chicken and fresh toppings!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "onion", "capsicum"],
  },
  bbqPizza: {
    name: "BBQ Pizza",
    price: 210,
    icon: "🍕",
    rating: "4.7",
    desc: "Smoky BBQ pizza with cheese,<br>onion and tasty sauce!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "onion", "chilli"],
  },
  mushroompizza: {
    name: "Mushroom Pizza",
    price: 180,
    icon: "🍕",
    rating: "4.4",
    desc: "Mushroom pizza with creamy cheese,<br>fresh herbs and crispy base!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  cheeseburst: {
    name: "Cheese Burst Pizza",
    price: 240,
    icon: "🍕",
    rating: "4.9",
    desc: "Extra cheesy burst pizza with soft base,<br>mozzarella and special seasoning!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "tomato", "capsicum"],
  },
  pepperoni: {
    name: "Pepperoni Pizza",
    price: 230,
    icon: "🍕",
    rating: "4.8",
    desc: "Pepperoni style pizza with cheese,<br>crispy base and spicy toppings!",
    back: "pizzas.html",
    addons: ["cheeseaddon", "chilli", "onion"],
  },
  fries: {
    name: "French Fries",
    price: 70,
    icon: "🍟",
    rating: "4.5",
    desc: "Crispy golden fries,<br>hot and tasty snack!",
    back: "all.html",
    addons: ["cheeseaddon", "chilli", "tomato"],
  },
  noodles: {
    name: "Noodles",
    price: 120,
    icon: "🍜",
    rating: "4.4",
    desc: "Hot noodles with veggies,<br>spicy sauce and yummy taste!",
    back: "all.html",
    addons: ["chilli", "onion", "capsicum"],
  },
  sandwich: {
    name: "Sandwich",
    price: 90,
    icon: "🥪",
    rating: "4.3",
    desc: "Fresh sandwich with veggies,<br>cheese and soft bread!",
    back: "all.html",
    addons: ["cheeseaddon", "tomato", "lettuce"],
  },
  donut: {
    name: "Donut",
    price: 60,
    icon: "🍩",
    rating: "4.4",
    desc: "Sweet donut with soft bread,<br>perfect dessert bite!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  cookie: {
    name: "Cookie",
    price: 50,
    icon: "🍪",
    rating: "4.3",
    desc: "Crunchy cookie with sweet taste,<br>best snack after food!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  cupcake: {
    name: "Cupcake",
    price: 75,
    icon: "🧁",
    rating: "4.5",
    desc: "Cute cupcake with soft cream,<br>sweet and tasty dessert!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  pudding: {
    name: "Pudding",
    price: 85,
    icon: "🍮",
    rating: "4.4",
    desc: "Soft pudding dessert,<br>creamy and delicious!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  milkshake: {
    name: "Milkshake",
    price: 110,
    icon: "🥤",
    rating: "4.6",
    desc: "Cold milkshake with creamy flavour,<br>sweet and refreshing!",
    back: "desserts.html",
    addons: ["cheeseaddon", "tomato", "chilli"],
  },
  kfc: {
    name: "KFC Burger",
    price: 150,
    icon: "🍔",
    rating: "4.6",
    desc: "Crispy chicken burger with creamy mayo,<br>cheese and fresh lettuce!",
    back: "burgers.html",
    addons: ["cheeseaddon", "lettuce", "tomato"],
  },
  mexican: {
    name: "Mexican Burger",
    price: 180,
    icon: "🍔",
    rating: "4.7",
    desc: "Spicy Mexican style burger with jalapeno,<br>cheese and crunchy veggies!",
    back: "burgers.html",
    addons: ["chilli", "cheeseaddon", "tomato"],
  },
  crispy: {
    name: "Crispy Chicken",
    price: 100,
    icon: "🍔",
    rating: "4.4",
    desc: "Crunchy crispy chicken patty with soft bun,<br>mayo and lettuce!",
    back: "burgers.html",
    addons: ["lettuce", "cheeseaddon", "tomato"],
  },
  tandoori: {
    name: "Tandoori Burger",
    price: 110,
    icon: "🍔",
    rating: "4.5",
    desc: "Tandoori flavoured burger with spicy sauce,<br>onion and fresh veggies!",
    back: "burgers.html",
    addons: ["onion", "chilli", "cheeseaddon"],
  },
  bbq: {
    name: "BBQ Chicken",
    price: 150,
    icon: "🍔",
    rating: "4.6",
    desc: "Smoky BBQ chicken burger with cheese,<br>onion and special sauce!",
    back: "burgers.html",
    addons: ["cheeseaddon", "onion", "lettuce"],
  },
  tomato: { name: "Tomato Add On", price: 20, icon: "🍅" },
  cheeseaddon: { name: "Cheese Add On", price: 30, icon: "🧀" },
  lettuce: { name: "Lettuce Add On", price: 20, icon: "🥬" },
  chilli: { name: "Chilli Add On", price: 20, icon: "🌶️" },
  capsicum: { name: "Capsicum Add On", price: 20, icon: "🫑" },
  onion: { name: "Onion Add On", price: 15, icon: "🧅" },
};
const defaultAddresses = [
  { title: "Home", line1: "21,Lake View Road,", line2: "Coimbatore - 641020" },
  {
    title: "Work",
    line1: "Tidel Park, IT Expressway,",
    line2: "Chennai - 641003",
  },
];
const payments = [
  { id: "upi", icon: "UPI", title: "UPI", sub: "Pay using any UPI app" },
  {
    id: "card",
    icon: '<i class="fa-regular fa-credit-card"></i>',
    title: "Credit / Debit Card",
    sub: "Visa, MasterCard, Rupay",
  },
  {
    id: "net",
    icon: '<i class="fa-solid fa-building-columns"></i>',
    title: "Net Banking",
    sub: "All major banks supported",
  },
  {
    id: "cod",
    icon: '<i class="fa-solid fa-hand-holding-dollar"></i>',
    title: "Cash on Delivery",
    sub: "Pay when your order arrives",
  },
];
function getCart() {
  return JSON.parse(localStorage.getItem("pizzaCart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("pizzaCart", JSON.stringify(cart));
}
function addToCart(id) {
  let cart = getCart();
  let item = cart.find((x) => x.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  if (
    !id.includes("addon") &&
    !["tomato", "lettuce", "chilli", "capsicum", "onion"].includes(id)
  )
    location.href = "cart.html";
  else alert((foods[id]?.name || "Item") + " added");
}
function changeQty(id, n) {
  let cart = getCart();
  let item = cart.find((x) => x.id === id);
  if (!item) return;
  item.qty += n;
  if (item.qty <= 0) cart = cart.filter((x) => x.id !== id);
  saveCart(cart);
  renderCart();
}
function deleteItem(id) {
  saveCart(getCart().filter((x) => x.id !== id));
  renderCart();
}
function currentId() {
  return new URLSearchParams(location.search).get("item") || "zinger";
}
function renderDetail() {
  const box = document.querySelector("[data-detail]");
  if (!box) return;
  const id = currentId();
  const f = foods[id] || foods.zinger;
  document.title = "Pizza Club - " + f.name;
  box.innerHTML = `<div class="hero-detail"><a class="back" href="${f.back}">‹</a><div class="big">${f.icon}</div></div><div class="detail-info"><h3 class="price" style="float:right;font-size:24px">Rs.${f.price}</h3><h3>⭐ ${f.rating}</h3><h2>${f.name}</h2><p>${f.desc}</p><p>Add Ons</p><div class="addons">${f.addons
    .map((id) => {
      let a = foods[id];
      return `<div class="addon" onclick="addToCart('${id}')">${a.icon}<span class="plus">+</span></div>`;
    })
    .join(
      "",
    )}</div><button class="btn" onclick="addToCart('${id}')" style="max-width:260px;margin:auto">Add to Cart</button></div>`;
}
function renderCart() {
  const wrap = document.querySelector("[data-cart]");
  if (!wrap) return;
  const cart = getCart();
  let itemTotal = 0;
  if (cart.length === 0) {
    localStorage.setItem("pizzaTotal", 0);
    wrap.innerHTML = `<h2>Your cart is empty</h2><a class="btn" href="home.html" style="max-width:300px">Go to Home</a>`;
    return;
  }
  const rows = cart
    .map((c) => {
      const f = foods[c.id];
      const total = f.price * c.qty;
      itemTotal += total;
      return `<div class="cart-row"><div class="cart-img">${f.icon}</div><div><h3>${f.name}</h3><h2 class="price">Rs.${f.price}</h2><p class="qty"><button onclick="changeQty('${c.id}',-1)">⊖</button> <span>${c.qty}</span> <button onclick="changeQty('${c.id}',1)">⊕</button></p></div><i onclick="deleteItem('${c.id}')" class="fa-regular fa-trash-can trash"></i></div>`;
    })
    .join("");
  const delivery = 30,
    discount = 20,
    total = itemTotal + delivery - discount;
  localStorage.setItem("pizzaTotal", total);
  wrap.innerHTML =
    rows +
    `<div class="line"></div><h2>Price Details</h2><div class="totals"><div><span>Item Total</span><span>Rs.${itemTotal}</span></div><div><span>Delivery Fee</span><span>Rs.${delivery}</span></div><div><span>Discount</span><span>-Rs.${discount}</span></div></div><div class="line"></div><h2>Total Amount <span class="price" style="float:right">Rs.${total}</span></h2><a class="btn" href="address.html" style="max-width:350px;margin-left:auto">Proceed to Checkout</a>`;
}
function getAddresses() {
  return JSON.parse(
    localStorage.getItem("pizzaAddresses") || JSON.stringify(defaultAddresses),
  );
}
function saveAddresses(a) {
  localStorage.setItem("pizzaAddresses", JSON.stringify(a));
}
function selectAddress(i) {
  localStorage.setItem("selectedAddress", i);
  renderAddress();
}
function editAddress(i) {
  let a = getAddresses();
  let text = prompt(
    "Edit address",
    `${a[i].title}|${a[i].line1}|${a[i].line2}`,
  );
  if (!text) return;
  let p = text.split("|");
  a[i] = {
    title: p[0] || a[i].title,
    line1: p[1] || a[i].line1,
    line2: p[2] || a[i].line2,
  };
  saveAddresses(a);
  renderAddress();
}
function addAddress() {
  let text = prompt(
    "Enter address like: Name|Line 1|City - Pincode",
    "Other|Street name,|City - Pincode",
  );
  if (!text) return;
  let p = text.split("|");
  let a = getAddresses();
  a.push({ title: p[0] || "New", line1: p[1] || "", line2: p[2] || "" });
  saveAddresses(a);
  localStorage.setItem("selectedAddress", a.length - 1);
  renderAddress();
}
function renderAddress() {
  const box = document.querySelector("[data-address-list]");
  if (!box) return;
  const a = getAddresses();
  let selected = +(localStorage.getItem("selectedAddress") || 0);
  box.innerHTML = a
    .map(
      (x, i) =>
        `<div class="address-card ${i === selected ? "selected" : ""}" onclick="selectAddress(${i})"><p><span class="radio">${i === selected ? "⦿" : "○"}</span><b>${x.title}</b><br/><span style="margin-left:43px">${x.line1}<br/><span style="margin-left:43px">${x.line2}</span></span></p><b class="green" onclick="event.stopPropagation();editAddress(${i})">Edit</b></div>`,
    )
    .join("");
}
function selectPayment(id) {
  localStorage.setItem("paymentMethod", id);
  renderPayment();
}
function renderPayment() {
  const box = document.querySelector("[data-payment-list]");
  if (!box) return;
  const sel = localStorage.getItem("paymentMethod") || "upi";
  box.innerHTML = payments
    .map(
      (p) =>
        `<div class="pay-card ${sel === p.id ? "selected" : ""}" onclick="selectPayment('${p.id}')"><span class="pay-radio">${sel === p.id ? "⦿" : "○"}</span><span>${p.icon}</span><p><b style="font-size:22px">${p.title}</b><br/>${p.sub}</p></div>`,
    )
    .join("");
}
function updatePayment() {
  const t = localStorage.getItem("pizzaTotal") || 0;
  document
    .querySelectorAll("[data-total]")
    .forEach((e) => (e.textContent = "Rs." + t));
}
function goConfirm() {
  if (!localStorage.getItem("paymentMethod"))
    localStorage.setItem("paymentMethod", "upi");
  location.href = "confirmed.html";
}

const searchableItems = [
  "zinger",
  "cheese",
  "burger",
  "pizza",
  "kfc",
  "mexican",
  "crispy",
  "tandoori",
  "bbq",
  "doublecheese",
  "vegburger",
  "chickenburger",
  "eggburger",
  "spicyburger",
  "vegpizza",
  "paneerpizza",
  "cornpizza",
  "margarita",
  "chickenpizza",
  "bbqPizza",
  "mushroompizza",
  "cheeseburst",
  "pepperoni",
  "fries",
  "noodles",
  "sandwich",
  "brownie",
  "cake",
  "icecream",
  "donut",
  "cookie",
  "cupcake",
  "pudding",
  "milkshake",
];
const defaultRecent = [
  "Burger",
  "Chicken Burger",
  "Pizza",
  "Fries",
  "BBQ Chicken",
];
function getRecentSearches() {
  return JSON.parse(
    localStorage.getItem("recentSearches") || JSON.stringify(defaultRecent),
  );
}
function saveRecentSearches(list) {
  localStorage.setItem("recentSearches", JSON.stringify(list.slice(0, 5)));
}
function addRecentSearch(q) {
  q = (q || "").trim();
  if (!q) return;
  let list = getRecentSearches().filter(
    (x) => x.toLowerCase() !== q.toLowerCase(),
  );
  list.unshift(q);
  saveRecentSearches(list);
}
function foodCard(id) {
  const f = foods[id];
  return `<a class="food-card" href="detail.html?item=${id}"><div class="pic">${f.icon}</div><small>${f.name}</small><b class="price">Rs.${f.price}</b><span class="plus" onclick="event.preventDefault();event.stopPropagation();addToCart('${id}')">+</span></a>`;
}
function searchMatch(q) {
  q = (q || "").toLowerCase().trim();
  if (!q) return searchableItems.slice(0, 4);
  return searchableItems.filter(
    (id) => foods[id].name.toLowerCase().includes(q) || id.includes(q),
  );
}
function chooseSearch(q) {
  const input = document.getElementById("searchInput");
  if (input) input.value = q;
  addRecentSearch(q);
  renderSearchPage();
}
function renderSearchPage() {
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  const sug = document.getElementById("suggestions");
  const recent = document.getElementById("recentSearches");
  if (!input || !results || !sug || !recent) return;
  const q = input.value.trim();
  const matches = searchMatch(q);
  results.innerHTML = matches.length
    ? matches.map(foodCard).join("")
    : `<p class="no-result">No items found</p>`;
  sug.innerHTML = q
    ? matches
        .map(
          (id) =>
            `<div class="suggest-row" onclick="chooseSearch('${foods[id].name}')"><span>🔍</span><span>${foods[id].name}</span><b>Rs.${foods[id].price}</b></div>`,
        )
        .join("")
    : "";
  recent.innerHTML = getRecentSearches()
    .map((x) => `<div class="pill" onclick="chooseSearch('${x}')">↶ ${x}</div>`)
    .join("");
}
function setupSearch() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  const clear = document.getElementById("clearSearch");
  const clearRecent = document.getElementById("clearRecent");
  input.addEventListener("input", renderSearchPage);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addRecentSearch(input.value);
      renderSearchPage();
    }
  });
  clear?.addEventListener("click", () => {
    input.value = "";
    renderSearchPage();
    input.focus();
  });
  clearRecent?.addEventListener("click", () => {
    saveRecentSearches([]);
    renderSearchPage();
  });
  renderSearchPage();
}

document.addEventListener("DOMContentLoaded", () => {
  renderDetail();
  renderCart();
  renderAddress();
  renderPayment();
  updatePayment();
  setupSearch();
});

const categoryItems = {
  all: [
    "zinger",
    "cheese",
    "burger",
    "pizza",
    "kfc",
    "mexican",
    "crispy",
    "tandoori",
    "bbq",
    "doublecheese",
    "vegburger",
    "chickenburger",
    "eggburger",
    "spicyburger",
    "vegpizza",
    "paneerpizza",
    "cornpizza",
    "margarita",
    "chickenpizza",
    "bbqPizza",
    "mushroompizza",
    "cheeseburst",
    "pepperoni",
    "fries",
    "noodles",
    "sandwich",
    "brownie",
    "cake",
    "icecream",
    "donut",
    "cookie",
    "cupcake",
    "pudding",
    "milkshake",
  ],
  burger: [
    "zinger",
    "burger",
    "kfc",
    "mexican",
    "crispy",
    "tandoori",
    "bbq",
    "doublecheese",
    "vegburger",
    "chickenburger",
    "eggburger",
    "spicyburger",
  ],
  pizza: [
    "cheese",
    "pizza",
    "vegpizza",
    "paneerpizza",
    "cornpizza",
    "margarita",
    "chickenpizza",
    "bbqPizza",
    "mushroompizza",
    "cheeseburst",
    "pepperoni",
  ],
  dessert: [
    "brownie",
    "cake",
    "icecream",
    "donut",
    "cookie",
    "cupcake",
    "pudding",
    "milkshake",
  ],
};
function smallFoodCard(id) {
  const f = foods[id];
  return `<a class="small-card" href="detail.html?item=${id}"><div class="cat-img">${f.icon}</div>${f.name}<br/><b class="price">Rs.${f.price}</b><span class="plus">+</span></a>`;
}
function renderCategoryPage() {
  const box = document.querySelector("[data-category]");
  if (!box) return;
  const type = box.dataset.category || "all";
  box.innerHTML = (categoryItems[type] || categoryItems.all)
    .map(smallFoodCard)
    .join("");
}
document.addEventListener("DOMContentLoaded", renderCategoryPage);
