const CITIES = ["Delhi", "Mumbai", "Bengaluru", "Jaipur", "Lucknow", "Pune"];
const SERVICES = [
  { id: "buy-sell", label: "Buy/Sell" },
  { id: "taxi", label: "Taxi" },
  { id: "food", label: "Food" },
];

const state = {
  user: JSON.parse(localStorage.getItem("cc_user") || "null"),
  city: localStorage.getItem("cc_city") || "",
};

const authStatus = document.getElementById("authStatus");
const authSection = document.getElementById("authSection");
const citySection = document.getElementById("citySection");
const dashboardSection = document.getElementById("dashboardSection");
const dashboardTitle = document.getElementById("dashboardTitle");
const cityGrid = document.getElementById("cityGrid");
const tabs = document.getElementById("serviceTabs");

function persistUser(user) {
  state.user = user;
  localStorage.setItem("cc_user", JSON.stringify(user));
}

function usersDb() {
  return JSON.parse(localStorage.getItem("cc_users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("cc_users", JSON.stringify(users));
}

function activeStorageKey(type) {
  return `cc_${type}_${state.city}`;
}

function addItem(type, item) {
  const key = activeStorageKey(type);
  const records = JSON.parse(localStorage.getItem(key) || "[]");
  records.unshift(item);
  localStorage.setItem(key, JSON.stringify(records));
}

function getItems(type) {
  return JSON.parse(localStorage.getItem(activeStorageKey(type)) || "[]");
}

function setActiveTab(tabId) {
  [...document.querySelectorAll(".service-panel")].forEach((p) => p.classList.add("hidden"));
  document.getElementById(`panel-${tabId}`).classList.remove("hidden");
  [...tabs.children].forEach((t) => t.classList.remove("active"));
  document.querySelector(`[data-tab='${tabId}']`).classList.add("active");
}

function renderCityCards() {
  cityGrid.innerHTML = "";
  CITIES.forEach((city) => {
    const btn = document.createElement("button");
    btn.textContent = city;
    btn.className = "city-btn";
    btn.onclick = () => {
      state.city = city;
      localStorage.setItem("cc_city", city);
      render();
    };
    cityGrid.appendChild(btn);
  });
}

function renderTabs() {
  tabs.innerHTML = "";
  SERVICES.forEach((service, idx) => {
    const btn = document.createElement("button");
    btn.className = `tab ${idx === 0 ? "active" : ""}`;
    btn.textContent = service.label;
    btn.dataset.tab = service.id;
    btn.onclick = () => setActiveTab(service.id);
    tabs.appendChild(btn);
  });
}

function renderFeed(targetId, type, format) {
  const target = document.getElementById(targetId);
  const template = document.getElementById("itemTemplate");
  target.innerHTML = "";
  const items = getItems(type);
  if (!items.length) {
    target.innerHTML = "<p>No entries yet for this city.</p>";
    return;
  }
  items.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector(".meta").textContent = `${item.by} • ${new Date(item.createdAt).toLocaleString()}`;
    node.querySelector(".body").textContent = format(item);
    target.appendChild(node);
  });
}

function bindForms() {
  document.getElementById("listingForm").onsubmit = (e) => {
    e.preventDefault();
    addItem("listing", {
      by: state.user.name,
      type: document.getElementById("listingType").value,
      category: document.getElementById("listingCategory").value,
      details: document.getElementById("listingDetails").value,
      createdAt: Date.now(),
    });
    e.target.reset();
    renderFeed("listingFeed", "listing", (i) => `[${i.type.toUpperCase()}] ${i.category} — ${i.details}`);
  };

  document.getElementById("taxiForm").onsubmit = (e) => {
    e.preventDefault();
    addItem("taxi", {
      by: state.user.name,
      pickup: document.getElementById("pickup").value,
      drop: document.getElementById("drop").value,
      time: document.getElementById("taxiTime").value,
      createdAt: Date.now(),
    });
    e.target.reset();
    renderFeed("taxiFeed", "taxi", (i) => `Taxi: ${i.pickup} → ${i.drop} at ${i.time}`);
  };

  document.getElementById("foodForm").onsubmit = (e) => {
    e.preventDefault();
    addItem("food", {
      by: state.user.name,
      restaurant: document.getElementById("restaurant").value,
      dish: document.getElementById("dish").value,
      qty: document.getElementById("qty").value,
      createdAt: Date.now(),
    });
    e.target.reset();
    renderFeed("foodFeed", "food", (i) => `${i.qty}x ${i.dish} from ${i.restaurant}`);
  };
}

function render() {
  authStatus.textContent = state.user ? `Logged in as ${state.user.name}` : "Not logged in";

  authSection.classList.toggle("hidden", Boolean(state.user));
  citySection.classList.toggle("hidden", !state.user || Boolean(state.city));
  dashboardSection.classList.toggle("hidden", !state.user || !state.city);

  if (state.user && state.city) {
    dashboardTitle.textContent = `${state.city} Services Dashboard`;
    renderTabs();
    bindForms();
    renderFeed("listingFeed", "listing", (i) => `[${i.type.toUpperCase()}] ${i.category} — ${i.details}`);
    renderFeed("taxiFeed", "taxi", (i) => `Taxi: ${i.pickup} → ${i.drop} at ${i.time}`);
    renderFeed("foodFeed", "food", (i) => `${i.qty}x ${i.dish} from ${i.restaurant}`);
  }
}

document.getElementById("signupBtn").onclick = () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!name || !email || password.length < 6) {
    alert("Provide valid name/email and password length of at least 6.");
    return;
  }

  const users = usersDb();
  if (users.some((u) => u.email === email)) {
    alert("User already exists. Please login.");
    return;
  }

  const user = { name, email, password };
  users.push(user);
  saveUsers(users);
  persistUser(user);
  render();
};

document.getElementById("loginBtn").onclick = () => {
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const user = usersDb().find((u) => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid credentials.");
    return;
  }
  persistUser(user);
  render();
};

document.getElementById("logoutBtn").onclick = () => {
  state.city = "";
  localStorage.removeItem("cc_city");
  localStorage.removeItem("cc_user");
  state.user = null;
  render();
};

renderCityCards();
render();
