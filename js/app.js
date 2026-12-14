const CART_KEY = "codeshelf-cart";
const DEMO_NUMBER = "01XXX-XXXXXX";
const MAX_QTY = 10;

const $ = (selector) => document.querySelector(selector);
const taka = (amount) => "৳" + amount.toLocaleString("en-IN");
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const regionName = (product) => product.region + " account only";

/* Cart: stores only product id, option number and quantity. Prices come from data.js. */
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return saved.filter((item) =>
      findProduct(item.id)?.options[item.option] &&
      Number.isInteger(item.qty) && item.qty > 0 && item.qty <= MAX_QTY);
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCount();
}

function cartLines() {
  return readCart().map((item) => {
    const product = findProduct(item.id);
    const option = product.options[item.option];
    return { ...item, product, label: option.label, sum: option.price * item.qty };
  });
}

const cartTotal = () => cartLines().reduce((total, line) => total + line.sum, 0);

function updateCount() {
  const count = readCart().reduce((n, item) => n + item.qty, 0);
  $("#cart-count").textContent = count;
}

/* Shared header and footer */
function drawFrame(page) {
  const link = (href, name, text) =>
    `<a href="${href}" ${page === name ? 'aria-current="page"' : ""}>${text}</a>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="demo">Demo site with sample prices. Please do not send any money.</div>
    <header class="site-head"><div class="wrap">
      <a class="brand" href="index.html">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="2" y="2" width="44" height="44" fill="#fff" stroke="#17171c" stroke-width="3"/>
          <path d="M9 17h30M9 33h30" stroke="#17171c" stroke-width="3"/>
          <path fill="#2747e0" d="M11 7h7v8h-7zM20 7h7v8h-7zM13 23h7v8h-7z"/>
          <path fill="#f28c28" d="M23 23h7v8h-7zM33 23h5v8h-5z"/>
        </svg>
        <span>CodeShelf<small>Digital codes in taka</small></span>
      </a>
      <nav class="nav" aria-label="Main">
        ${link("index.html", "home", "Home")}
        ${link("shop.html", "shop", "Shop")}
        ${link("index.html#help", "help", "Help")}
        ${link("cart.html", "cart", 'Cart (<span id="cart-count">0</span>)')}
      </nav>
    </div></header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-foot"><div class="wrap">
      <p>CodeShelf is an independent demo store. It is not affiliated with or endorsed by the brands listed.</p>
      <strong>Pay with bKash, Nagad or Rocket</strong>
    </div></footer>`);
  updateCount();
}

function productRow(product) {
  return `<li><a class="row" href="product.html?id=${product.id}">
    <span class="block">${product.short}</span>
    <div class="body"><h3>${product.name}</h3><p>${product.about}</p></div>
    <div class="side"><span class="price">from ${taka(product.options[0].price)}</span>
      <span class="tag">${regionName(product)}</span></div>
  </a></li>`;
}

/* Pages */
const PAGES = {
  home() {
    $("#popular").innerHTML = PRODUCTS.slice(0, 4).map(productRow).join("");
  },

  shop() {
    let type = "all";
    const search = $("#search");
    const show = () => {
      const words = search.value.trim().toLowerCase();
      const found = PRODUCTS.filter((p) =>
        (type === "all" || p.type === type) && p.name.toLowerCase().includes(words));
      $("#list").innerHTML = found.map(productRow).join("");
      $("#empty").hidden = found.length > 0;
    };
    search.addEventListener("input", show);
    document.querySelectorAll(".filter").forEach((button) =>
      button.addEventListener("click", () => {
        type = button.dataset.type;
        document.querySelectorAll(".filter").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === button)));
        show();
      }));
    show();
  },

  product() {
    const product = findProduct(new URLSearchParams(location.search).get("id"));
    if (!product) {
      $("#product").innerHTML = `<h1 class="page">Product not found</h1>
        <p><a class="btn" href="shop.html">See all products</a></p>`;
      return;
    }
    document.title = product.name + " | CodeShelf";
    $("#product").innerHTML = `
      <h1 class="page"><span class="mark">${product.name}</span></h1>
      <div class="split">
        <form id="buy" class="panel" novalidate>
          <fieldset><legend>Choose ${product.type === "gift" ? "a value" : "a plan"}</legend>
            <div class="choices">
              ${product.options.map((o, i) => `<label class="choice">
                <input type="radio" name="option" value="${i}" ${i === 0 ? "checked" : ""}>
                <span>${o.label}: ${taka(o.price)}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="warn">
            This code works only with a <strong>${product.region}</strong> account.
            <label class="check"><input type="checkbox" id="agree">
              I have a ${product.region} account and understand this</label>
          </div>
          <p class="error" id="error" role="alert"></p>
          <button class="btn" type="submit">Add to cart</button>
          <p class="added" id="added" role="status"></p>
        </form>
        <div>
          <h2>About this code</h2>
          <p>${product.about}</p>
          <h2 style="margin-top:28px">How to redeem</h2>
          <p>${product.redeem}</p>
        </div>
      </div>`;

    $("#buy").addEventListener("submit", (event) => {
      event.preventDefault();
      $("#added").textContent = "";
      if (!$("#agree").checked) {
        $("#error").textContent = `Tick the box to confirm you have a ${product.region} account.`;
        return;
      }
      $("#error").textContent = "";
      const option = Number(new FormData(event.target).get("option"));
      const cart = readCart();
      const same = cart.find((i) => i.id === product.id && i.option === option);
      if (same) same.qty = Math.min(same.qty + 1, MAX_QTY);
      else cart.push({ id: product.id, option, qty: 1 });
      saveCart(cart);
      $("#added").innerHTML = `Added to cart. <a href="cart.html">Go to cart</a>`;
    });
  },

  cart() {
    const show = () => {
      const lines = cartLines();
      if (!lines.length) {
        $("#cart").innerHTML = `<div class="panel"><p>Your cart is empty.</p>
          <p style="margin-top:16px"><a class="btn" href="shop.html">Browse products</a></p></div>`;
        return;
      }
      $("#cart").innerHTML = `<div class="split">
        <div class="panel">${lines.map((line, i) => `
          <div class="line">
            <div><h3>${line.product.name}, ${line.label}</h3>
              <p class="muted">${regionName(line.product)}</p></div>
            <div class="qty">
              <button data-i="${i}" data-step="-1" aria-label="One less">−</button>
              <span>${line.qty}</span>
              <button data-i="${i}" data-step="1" aria-label="One more">+</button>
              <button class="remove" data-i="${i}" data-step="0">Remove</button>
            </div>
            <span class="price">${taka(line.sum)}</span>
          </div>`).join("")}
        </div>
        <div class="panel">
          <div class="total"><span>Total</span><span>${taka(cartTotal())}</span></div>
          <a class="btn" href="checkout.html">Continue to payment</a>
        </div>
      </div>`;
    };

    $("#cart").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-i]");
      if (!button) return;
      const cart = readCart();
      const index = Number(button.dataset.i);
      const step = Number(button.dataset.step);
      cart[index].qty = step === 0 ? 0 : Math.min(cart[index].qty + step, MAX_QTY);
      saveCart(cart.filter((item) => item.qty > 0));
      show();
    });
    show();
  },

  checkout() {
    if (!cartLines().length) {
      location.replace("cart.html");
      return;
    }
    const total = taka(cartTotal());
    $("#summary").innerHTML = cartLines().map((line) =>
      `<div class="line"><span>${line.product.name}, ${line.label} × ${line.qty}</span>
        <span class="price">${taka(line.sum)}</span></div>`).join("") +
      `<div class="total"><span>Total</span><span>${total}</span></div>`;

    const form = $("#pay");
    const howTo = () => {
      const method = new FormData(form).get("method");
      $("#instructions").innerHTML =
        `In your ${method} app, send <strong>${total}</strong> to <strong>${DEMO_NUMBER}</strong>,
         then enter the transaction ID below. This is a demo number, so do not send money.`;
    };
    form.addEventListener("change", howTo);
    howTo();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const value = (name) => data.get(name).trim();
      const checks = [
        ["name", value("name").length >= 2, "Enter your name."],
        ["phone", /^01[3-9]\d{8}$/.test(value("phone")), "Enter an 11-digit mobile number, such as 01712345678."],
        ["email", /^\S+@\S+\.\S+$/.test(value("email")), "Enter an email address so we can send your code."],
        ["trx", /^[A-Za-z0-9]{8,12}$/.test(value("trx")), "Enter the transaction ID: 8 to 12 letters and numbers."]
      ];
      const failed = checks.find(([, ok]) => !ok);
      if (failed) {
        $("#error").textContent = failed[2];
        form.elements[failed[0]].focus();
        return;
      }
      // A real store would send the order to a server here. The demo saves nothing personal.
      const order = "CS-" + Date.now().toString(36).toUpperCase().slice(-6);
      saveCart([]);
      $("#checkout").innerHTML = `<div class="panel">
        <h2>Order ${order} received</h2>
        <p><span class="tag solid">Waiting for payment check</span></p>
        <p style="margin:16px 0 24px">In the real store, your code is emailed after the payment of
          ${total} is confirmed. This demo does not send anything.</p>
        <a class="btn" href="shop.html">Back to the shop</a>
      </div>`;
      window.scrollTo(0, 0);
    });
  }
};

const page = document.body.dataset.page;
drawFrame(page);
PAGES[page]?.();
