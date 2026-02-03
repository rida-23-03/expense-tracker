let expenses = [];
let total = 0;

const expensesDiv = document.getElementById("expenses");
const totalEl = document.getElementById("total");

document.getElementById("addBtn").addEventListener("click", addExpense);

function addExpense() {
  const name = document.getElementById("name").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (!name || !amount || !category) {
    alert("Fill all fields");
    return;
  }

  const expense = {
    id: Date.now(),
    name,
    amount,
    category
  };

  expenses.push(expense);
  total += amount;

  render();
  clearInputs();
}

function render() {
  expensesDiv.innerHTML = "";
  totalEl.textContent = total;

  expenses.forEach(e => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <span>${e.name} • ${e.category}<br>₹ ${e.amount}</span>
      <button class="delete" onclick="removeExpense(${e.id})">Remove</button>
    `;
    expensesDiv.appendChild(div);
  });
}

function removeExpense(id) {
  const exp = expenses.find(e => e.id === id);
  total -= exp.amount;
  expenses = expenses.filter(e => e.id !== id);
  render();
}

function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
}
