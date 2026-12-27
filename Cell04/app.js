const MENU_ITEMS = [
  { id: "latte", name: "Latte", category: "coffee", price: 125, desc: "Coffee + Milk" },
  { id: "americano", name: "Black Coffee", category: "coffee", price: 115, desc: "Coffee + Water" },
  { id: "matcha", name: "Matcha", category: "non-coffee", price: 135, desc: "Matcha + Milk" },
  { id: "croissant", name: "Butter Croissant", category: "pastry", price: 95, desc: "Flour + Butter" }
];

document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("theme-toggle");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuGrid = document.getElementById("menu-grid");
  const orderList = document.getElementById("order-list");
  const orderTotal = document.getElementById("order-total");
  const bookingForm = document.getElementById("booking-form");
  const statusMsg = document.getElementById("booking-status");

  const cart = new Map();
  let activeCategory = "all";

  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    if (isDark) {
      delete document.documentElement.dataset.theme;
      themeBtn.textContent = "Dark mode";
    } else {
      document.documentElement.dataset.theme = "dark";
      themeBtn.textContent = "Light mode";
    }
  });

  function renderMenu() {
    const visible = activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

    menuGrid.innerHTML = "";
    visible.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div>
          <div class="card-meta">
            <span class="badge">${item.category}</span>
            <span>${item.price} THB</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <button class="primary-btn" type="button" data-id="${item.id}">Add to order</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        const currentQty = cart.get(item.id) || 0;
        cart.set(item.id, currentQty + 1);
        renderCart();
      });
      menuGrid.appendChild(card);
    });
  }

  function renderCart() {
    orderList.innerHTML = "";
    let total = 0;

    if (cart.size === 0) {
      const empty = document.createElement("li");
      empty.className = "order-item";
      empty.textContent = "No items selected yet.";
      orderList.appendChild(empty);
      orderTotal.textContent = "Total: 0 THB";
      return;
    }

    cart.forEach((qty, id) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return;
      total += item.price * qty;

      const li = document.createElement("li");
      li.className = "order-item";

      const label = document.createElement("span");
      label.textContent = `${item.name} x${qty} (${item.price * qty} THB)`;

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "ghost-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        if (qty > 1) {
          cart.set(id, qty - 1);
        } else {
          cart.delete(id);
        }
        renderCart();
      });

      li.append(label, removeBtn);
      orderList.appendChild(li);
    });

    orderTotal.textContent = `Total: ${total} THB`;
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenu();
    });
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const slot = document.getElementById("time-slot").value;
    if (!name) {
      statusMsg.textContent = "Please enter a guest name.";
      return;
    }
    statusMsg.textContent = `Table reserved for ${name} at ${slot}.`;
    bookingForm.reset();
  });

  renderMenu();
  renderCart();
});
