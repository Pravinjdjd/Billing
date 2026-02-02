const sales = JSON.parse(localStorage.getItem("monthlySales")) || [];
const container = document.getElementById("salesContainer");

if (sales.length === 0) {
  container.innerHTML = "<p style='text-align:center'>No sales yet</p>";
} else {
  const grouped = {};

  // 1. Month wise group pannuvom
  sales.forEach(s => {
    if (!grouped[s.month]) {
      grouped[s.month] = { name: s.monthName, items: {}, total: 0 };
    }

    const monthObj = grouped[s.month];

    // 2. Item wise check pannitu sum pannuvom
    if (!monthObj.items[s.item]) {
      monthObj.items[s.item] = { item: s.item, qty: s.qty, amount: s.amount };
    } else {
      monthObj.items[s.item].qty += s.qty;
      monthObj.items[s.item].amount += s.amount;
    }

    // 3. Month total sum
    monthObj.total += s.amount;
  });

  // 4. HTML generate pannuvom
  for (let key in grouped) {
    const m = grouped[key];
    let html = `<div class="month-card">
                  <div class="month-header">${m.name}</div>
                  <table class="sales-table">
                    <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>`;

    // Item wise loop
    for (let itemName in m.items) {
      const i = m.items[itemName];
      html += `<tr><td>${i.item}</td><td>${i.qty}</td><td>₹${i.amount}</td></tr>`;
    }

    html += `</table>
             <div class="month-total">Total: ₹${m.total}</div>
             </div>`;
    container.innerHTML += html;
  }
}
