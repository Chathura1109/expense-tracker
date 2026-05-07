const expName = document.getElementById("ex-name")
const expAmount = document.getElementById("ex-amount")
const expCategory = document.getElementById("ex-category")
const form = document.getElementById("expense-form")
const display = document.getElementById("display-ex")
const totalDisplay = document.getElementById("total")
let expenses = []

form.addEventListener("submit", function(event){
     event.preventDefault()
     const name = expName.value
     const amount = expAmount.value
     const category= expCategory.value

     console.log(name)
     console.log(amount)
     console.log(category)

     expenses.push({ id: Date.now(), name: name, amount: parseFloat(amount), category: category})
     console.log(expenses)
     saveExpenses()
     renderExpenses()
     form.reset()
})

function saveExpenses(){
  localStorage.setItem("expenses", JSON.stringify(expenses))
}

function loadExpenses(){
  const saved = JSON.parse(localStorage.getItem("expenses"))

  if (saved) {
    expenses = saved
    renderExpenses()
  }
}

function renderExpenses(){
 display.innerHTML = ""
 expenses.forEach(function(expense) {
 display.innerHTML += `
  <div class="expense-item">
    <span>${expense.name}</span>
    <span>$${expense.amount}</span>
    <span>${expense.category}</span>
    <button data-id="${expense.id}">Delete</button>
  </div>
`
  })

    const total = expenses.reduce(function(sum, expense) {
    return sum + expense.amount
   }, 0)
   totalDisplay.textContent = `Total : $ ${total.toFixed(2)}`
}

display.addEventListener("click", function(event) {
  const id = event.target.dataset.id
  if (id) {
    expenses = expenses.filter(function(expense) {
      return expense.id !== Number(id)
    })
    saveExpenses()
    renderExpenses()
  }
})

loadExpenses()



