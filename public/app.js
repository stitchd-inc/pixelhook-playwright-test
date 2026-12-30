const PRODUCTS = [
  { id: "fern", name: "Boston fern", price: 18, color: "#5a8f5c" },
  { id: "cactus", name: "Small cactus", price: 9, color: "#7aa35a" },
  { id: "monstera", name: "Monstera", price: 32, color: "#2f6b4a" },
];

const money = (amount) => `$${amount.toFixed(2)}`;
const loadCart = () => JSON.parse(localStorage.getItem("cart") ?? "{}");
const find = (selector) => document.querySelector(selector);

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCount();
}

function showCount() {
  find("[data-cart-count]").textContent = Object.values(loadCart()).reduce((sum, n) => sum + n, 0);
}

function showProducts(list) {
  list.innerHTML = PRODUCTS.map(
    (p) => `<li>
      <div class="picture" style="background: ${p.color}"></div>
      <h2>${p.name}</h2>
      <p>${money(p.price)}</p>
      <button data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button>
    </li>`,
  ).join("");
  list.addEventListener("click", (event) => {
    const id = event.target.dataset.add;
    if (!id) return;
    const cart = loadCart();
    saveCart({ ...cart, [id]: (cart[id] ?? 0) + 1 });
  });
}

function showCart(box) {
  const cart = loadCart();
  const items = PRODUCTS.filter((p) => cart[p.id]);
  if (items.length === 0) {
    box.innerHTML = `<p class="lead">It is empty.</p><a class="button" href="/">Look at the plants</a>`;
    return;
  }
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  box.innerHTML = `<table>
      <thead><tr><th>Plant</th><th>Quantity</th><th>Price</th></tr></thead>
      <tbody>${items
        .map((p) => `<tr><td>${p.name}</td><td>${cart[p.id]}</td><td>${money(p.price * cart[p.id])}</td></tr>`)
        .join("")}</tbody>
      <tfoot><tr><th colspan="2">Total</th><td data-total>${money(total)}</td></tr></tfoot>
    </table>
    <a class="button" href="/checkout">Check out</a>`;
}

function handleCheckout(form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = form.querySelector("[role=alert]");
    const wrong = [...form.elements].find((field) => !field.checkValidity());
    error.hidden = !wrong;
    if (wrong) {
      error.textContent = `Please enter a valid ${wrong.name}.`;
      wrong.focus();
      return;
    }
    saveCart({});
    find("main").innerHTML = `<h1>Thank you!</h1><p class="lead">Your plants are on their way.</p>`;
  });
}

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
find("[data-ship-date]").textContent = tomorrow.toLocaleDateString("en-US", { dateStyle: "long" });

showCount();
if (find("[data-products]")) showProducts(find("[data-products]"));
if (find("[data-cart]")) showCart(find("[data-cart]"));
if (find("[data-checkout]")) handleCheckout(find("[data-checkout]"));
