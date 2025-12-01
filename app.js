// DOM elements
var form = document.getElementById("item-form");
var billBody = document.getElementById("bill-body");
var emptyMsg = document.getElementById("empty-message");

var totalItemsEl = document.getElementById("total-items");
var totalQtyEl = document.getElementById("total-qty");
var subtotalEl = document.getElementById("subtotal");
var taxEl = document.getElementById("tax");
var grandTotalEl = document.getElementById("grand-total");
var clearBtn = document.getElementById("clear-bill");

// Data
var items = []; // {id, name, price, qty, total}

// Re-render table and totals
function renderBill() {
  billBody.innerHTML = "";

  if (items.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  var totalQty = 0;
  var subtotal = 0;

  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    totalQty += item.qty;
    subtotal += item.total;

    var tr = document.createElement("tr");

    tr.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + item.name + "</td>" +
      "<td>₹" + item.price + "</td>" +
      "<td>" + item.qty + "</td>" +
      "<td>₹" + item.total + "</td>" +
      '<td><button class="action-btn" data-id="' +
      item.id +
      '">Remove</button></td>';

    billBody.appendChild(tr);
  }

  var tax = Math.round(subtotal * 0.10); // 10% tax
  var grand = subtotal + tax;

  totalItemsEl.textContent = items.length;
  totalQtyEl.textContent = totalQty;
  subtotalEl.textContent = "₹" + subtotal;
  taxEl.textContent = "₹" + tax;
  grandTotalEl.textContent = "₹" + grand;
}

// Add item
form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("itemName").value.trim();
  var price = Number(document.getElementById("itemPrice").value);
  var qty = Number(document.getElementById("itemQty").value);

  if (!name || price <= 0 || qty <= 0) {
    return;
  }

  var item = {
    id: Date.now(),
    name: name,
    price: price,
    qty: qty,
    total: price * qty
  };

  items.push(item);
  renderBill();

  form.reset();
  document.getElementById("itemPrice").value = 100;
  document.getElementById("itemQty").value = 1;
});

// Remove item (event delegation)
billBody.addEventListener("click", function (e) {
  var id = e.target.getAttribute("data-id");
  if (!id) return;

  var newItems = [];
  for (var i = 0; i < items.length; i++) {
    if (String(items[i].id) !== String(id)) {
      newItems.push(items[i]);
    }
  }
  items = newItems;
  renderBill();
});

// Clear whole bill
clearBtn.addEventListener("click", function () {
  items = [];
  renderBill();
});

// Initial render
renderBill();