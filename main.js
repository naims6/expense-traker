const addTransactionBtn = document.querySelector(".add-transaction");
const historyContainer = document.querySelector(".history-container");
const incomeBalance = document.querySelector(".income-balance");
const expenseBalance = document.querySelector(".expense-balance");
const mainBalance = document.querySelector(".main-balance");

let history = [];
let income = 0;
let expense = 0;

function handleTransaction(e) {
  e.preventDefault();
  let name = document.getElementById("name").value;
  let incomeNumber = parseInt(document.getElementById("number").value);
  let borderColor = "";

  if (name === "" || incomeNumber === "") {
    alert("first add input value");
    return;
  }
  if (incomeNumber < 0) {
    borderColor = "border-red-500";
    expense += incomeNumber;
    expenseBalance.innerHTML = Math.abs(expense);
    // document.querySelector(".history-item").classList.add("border-green-500");
    history.push({ name, incomeNumber, borderColor });
  }
  if (incomeNumber > 0) {
    borderColor = "border-green-500";
    income += incomeNumber;
    incomeBalance.innerHTML = income;
    // document.querySelector(".history-item").classList.add("border-red-500");
    history.push({ name, incomeNumber, borderColor });
  }

  createHistory();

  let balance = income - Math.abs(expense);
  mainBalance.innerHTML = balance;
}

// Creting History
function createHistory() {
  historyContainer.innerHTML = history
    .map((item) => {
      return `<li class="history-item flex justify-between items-center bg-white border-r-4 ${item.borderColor} shadow-md py-4 px-2 rounded-md">
        <span class="text-xl text-gray-500">${item.name}</span>
        <span class="text-xl text-gray-500"> ${item.incomeNumber}</span>
    </li>`;
    })
    .join("");
}
addTransactionBtn.addEventListener("click", handleTransaction);
