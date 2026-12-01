// Assignment 5: JavaScript in Depth
// Question 1: Block Scoping & Immutability

const serverConfig = {
port: 3000,
env: "development"
};

// Change the port property
serverConfig.port = 8080;

// Add a new property
serverConfig.timeout = 5000;

console.log(serverConfig);

// Explanation:
// The const keyword prevents reassignment of
// the variable, but it does not prevent changes
// to the properties of an object.
// Therefore, we can modify the port and add
// the timeout property without a TypeError.

// Question 2: DOM Element Creation and Event Delegation

if (typeof document !== "undefined") {
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

if (addTaskBtn && taskInput && taskList) {
addTaskBtn.addEventListener("click", function () {
const taskText = taskInput.value.trim();

if (taskText === "") {
return;
}

const li = document.createElement("li");
li.textContent = taskText + " ";

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.className = "delete-btn";

li.appendChild(deleteBtn);
taskList.appendChild(li);

taskInput.value = "";
});

taskList.addEventListener("click", function (event) {
if (event.target.classList.contains("delete-btn")) {
event.target.closest("li").remove();
}
});
}
}

// Explanation:
// This code creates a new list item when the Add Task
// button is clicked. Each item contains a Delete button.
// Event delegation allows the task list to handle clicks
// and remove the selected item from the DOM.

// Question 3: Asynchronous Chaining with Promises

function processOrder(orderId) {
return new Promise((resolve, reject) => {

if (!orderId || orderId < 0) {
reject(new Error("Invalid Order ID"));
return;
}

setTimeout(() => {
console.log(`Verifying inventory for order ${orderId}...`);

setTimeout(() => {
console.log("Processing payment...");

setTimeout(() => {
resolve({
orderId: orderId,
status: "SUCCESS",
timestamp: new Date()
});
}, 500);

}, 500);

}, 500);
});
}

// Test the function
processOrder(101)
.then(result => console.log(result))
.catch(error => console.error(error.message));

// Explanation:
// The Promise performs three steps in sequence.
// Each step waits 500 milliseconds.
// Invalid order IDs are rejected immediately.
// A valid order returns a confirmation object
// after all three steps are completed.

// Question 4: Advanced Array Transformations

const transactions = [
{ id: 101, item: "Laptop", status: "completed", price: 1200 },
{ id: 102, item: "Mouse", status: "cancelled", price: 25 },
{ id: 103, item: "Keyboard", status: "completed", price: 100 },
{ id: 104, item: "Monitor", status: "pending", price: 300 },
{ id: 105, item: "Headphones", status: "completed", price: 150 }
];

const totalRevenue = transactions
.filter(transaction => transaction.status !== "cancelled")
.map(transaction => ({
...transaction,
taxedAmount: transaction.price * 1.08
}))
.reduce((total, transaction) => {
if (transaction.status === "completed") {
return total + transaction.taxedAmount;
}
return total;
}, 0);

console.log("Total Revenue: $" + totalRevenue.toFixed(2));

// Explanation:
// filter() removes cancelled transactions.
// map() adds an 8% tax to each remaining transaction.
// reduce() calculates the total revenue from
// completed transactions only.