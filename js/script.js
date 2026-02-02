let defaultMenu = [
  {
    id: 1,
    name: "Idly",
    price: 20,
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
  },
  {
    id: 2,
    name: "Puttu",
    price: 40,
    img: "data:image/jpeg;base64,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",
  },
  {
    id: 3,
    name: "Poori",
    price: 50,
    img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84",
  },
  {
    id: 4,
    name: "Dosa",
    price: 45,
    img: "https://images.unsplash.com/photo-1630383249896-424e482df921",
  },
  {
    id: 5,
    name: "Vada",
    price: 15,
    img: "https://images.unsplash.com/photo-1613844237701-8f3664fc2eff",
  },
  {
    id: 6,
    name: "Pazhampori",
    price: 25,
    img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f",
  },
  {
    id: 7,
    name: "Coffee",
    price: 15,
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
];

// load menu from localStorage (IMPORTANT)
let menu = JSON.parse(localStorage.getItem("menu")) || defaultMenu;

// auto next id
let nextId = Math.max(...menu.map((i) => i.id)) + 1;

// save menu helper
function saveMenu() {
  localStorage.setItem("menu", JSON.stringify(menu));
}
// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || {};
if (!localStorage.getItem("menu")) {
  saveMenu();
}

let editItemId = null;

function editItem(id) {
  const item = menu.find((i) => i.id === id);
  editItemId = id;

  document.getElementById("editItemName").innerText = item.name;
  document.getElementById("editPrice").value = item.price;
  document.getElementById("editBox").style.display = "flex";
}

function closeEdit() {
  document.getElementById("editBox").style.display = "none";
  editItemId = null;
}

function updatePrice() {
  const newPrice = Number(document.getElementById("editPrice").value);
  if (!newPrice || newPrice <= 0) {
    alert("Enter valid price");
    return;
  }

  const item = menu.find((i) => i.id === editItemId);
  item.price = newPrice;

  saveMenu();
  renderMenu();
  closeEdit();
}

function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";
  menu.forEach((item) => {
    menuDiv.innerHTML += `
      <div class="item">
        ${item.img ? `<img src="${item.img}">` : ""}
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${item.id})">Add</button>
        <button class="danger" onclick="confirmDelete(${item.id})">Delete</button>
        <button onclick="editItem(${item.id})">Edit</button>
      </div>`;
  });
}

function addToCart(id) {
  id = Number(id); // ⭐ IMPORTANT

  if (!cart[id]) {
    const item = menu.find((i) => i.id === id);
    cart[id] = { ...item, qty: 1 };
  } else {
    cart[id].qty++;
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const cartDiv = document.getElementById("cartItems");
  cartDiv.innerHTML = "";
  let total = 0;

  Object.values(cart).forEach((item) => {
    const amount = item.price * item.qty;
    total += amount;

    cartDiv.innerHTML += `
      <div class="cart-card">
        <img src="${item.img}" class="cart-img">

        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.qty} = <b>₹${amount}</b></p>

          <div class="cart-actions">
            <button onclick="changeQty(${item.id},1)">+</button>
            <button onclick="changeQty(${item.id},-1)">−</button>
            <button class="delete" onclick="deleteItem(${item.id})">🗑</button>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
  document.querySelector(".pay").disabled = total === 0;
}

function changeQty(id, delta) {
  id = Number(id); // ⭐ IMPORTANT

  if (cart[id]) {
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    saveCart();
    renderCart();
  }
}
function deleteItem(id) {
  id = Number(id);
  delete cart[id];
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function clearCart() {
  cart = {};
  saveCart();
  renderCart();
}
function toggleManageMenu() {
  const box = document.getElementById("manageMenu");
  box.classList.add("show");   // ONLY class
}
function addNewItem() {
  if (!itemName.value || !itemPrice.value || !itemImg.value) {
    alert("All fields required");
    return;
  }

  const newItem = {
    id: nextId++,
    name: itemName.value,
    price: Number(itemPrice.value),
    img: itemImg.value,
  };

  menu.push(newItem);
  saveMenu();
  renderMenu();
  closeManageMenu();   // ⭐ UI intact
}

function closeManageMenu() {
  const box = document.getElementById("manageMenu");
  box.classList.remove("show");   // ONLY class

  // inputs clear
  document.getElementById("itemName").value = "";
  document.getElementById("itemPrice").value = "";
  document.getElementById("itemImg").value = "";
}


function saveMonthlySales() {
  let sales = JSON.parse(localStorage.getItem("monthlySales")) || [];
  const date = new Date();
  const monthKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
  Object.values(cart).forEach((i) => {
    sales.push({
      month: monthKey,
      monthName: date.toLocaleString("default", {
        month: "long",
        year: "numeric",
      }),
      item: i.name,
      qty: i.qty,
      amount: i.price * i.qty,
    });
  });
  localStorage.setItem("monthlySales", JSON.stringify(sales));
}

function payNow() {
  if (Object.keys(cart).length === 0) return;
  localStorage.setItem("payAmount", document.getElementById("total").innerText);
  saveMonthlySales();
  //window.location.href = "pay.html";
  // window.location.href = "pay.html";
  
  window.open("pay.html", "_blank");

}

function printBill() {
  window.print();
}

renderMenu();
renderCart();
let deleteItemId = null;

function confirmDelete(id) {
  const item = menu.find((i) => i.id === id);
  deleteItemId = id;

  document.getElementById("confirmImg").src = item.img;
  document.getElementById("confirmName").innerText = item.name;
  document.getElementById("confirmBox").style.display = "flex";
}

function closeConfirm() {
  document.getElementById("confirmBox").style.display = "none";
  deleteItemId = null;
}

function deleteConfirmed() {
  menu = menu.filter((i) => i.id !== deleteItemId);
  saveMenu(); // localStorage save
  renderMenu(); // UI refresh
  closeConfirm(); // popup close
}
function downloadReport() {
  window.location.href = "monthly-report.pdf";
}
