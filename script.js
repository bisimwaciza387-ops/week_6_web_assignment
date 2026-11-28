
// ==========================================
// SPENDWISE - WEEK 6 JAVASCRIPT PROJECT
// ==========================================


// 1. VARIABLES AND ARRAYS

// Create an array to store multiple expense records.
const expenses = [];

// Store the monthly budget.
let monthlyBudget = 0;


// 2. SELECT HTML ELEMENTS USING THE DOM

const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");

const expenseForm = document.getElementById("expense-form");
const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const expenseCategoryInput = document.getElementById("expense-category");

const expenseList = document.getElementById("expense-list");

const budgetTotal = document.getElementById("budget-total");
const expenseTotal = document.getElementById("expense-total");
const remainingTotal = document.getElementById("remaining-total");

const budgetMessage = document.getElementById("budget-message");

const clearExpensesButton =
    document.getElementById("clear-expenses");


// Display the current year in the footer.
document.getElementById("current-year").textContent =
    new Date().getFullYear();


// 3. FORMAT MONEY INTO KENYAN SHILLINGS

function formatMoney(amount) {

    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES"
    }).format(amount);

}


// 4. SET MONTHLY BUDGET USING EVENT LISTENER

budgetForm.addEventListener("submit", function(event) {

    // Prevent the webpage from refreshing.
    event.preventDefault();

    const enteredBudget = Number(budgetInput.value);

    // Use conditional statements to validate the budget.
    if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {

        showMessage(
            "Please enter a budget greater than zero.",
            "danger"
        );

        return;
    }

    // Save the user's monthly budget.
    monthlyBudget = enteredBudget;

    // Update the dashboard.
    renderDashboard();

    // Clear the input field.
    budgetForm.reset();

});


// 5. ADD EXPENSES USING ARRAYS AND OBJECTS

expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get information entered by the user.
    const description = expenseNameInput.value.trim();

    const amount = Number(expenseAmountInput.value);

    const category = expenseCategoryInput.value;


    // Validate user input using conditionals.
    if (
        description === "" ||
        category === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        showMessage(
            "Enter a description, choose a category, and enter an amount above zero.",
            "danger"
        );

        return;
    }


    // Store the expense as an object inside the array.
    expenses.push({

        id: Date.now() + Math.random(),

        description: description,

        amount: amount,

        category: category

    });


    // Clear the expense form.
    expenseForm.reset();

    // Refresh the dashboard.
    renderDashboard();

});


// 6. CALCULATE TOTAL EXPENSES USING A FOR LOOP

function calculateTotalExpenses() {

    let total = 0;

    // Loop through every expense in the array.
    for (let i = 0; i < expenses.length; i++) {

        total += expenses[i].amount;

    }

    return total;

}


// 7. UPDATE THE DASHBOARD USING DOM MANIPULATION

function renderDashboard() {

    // Calculate total expenses.
    const total = calculateTotalExpenses();

    // Calculate the remaining balance.
    const remaining = monthlyBudget - total;


    // Display updated financial information.
    budgetTotal.textContent = formatMoney(monthlyBudget);

    expenseTotal.textContent = formatMoney(total);

    remainingTotal.textContent = formatMoney(remaining);


    // Highlight negative remaining balances.
    remainingTotal.classList.toggle(
        "negative",
        remaining < 0
    );


    // Clear previous expense records from the table.
    expenseList.innerHTML = "";


    // Check whether the expenses array is empty.
    if (expenses.length === 0) {

        const row = document.createElement("tr");

        row.className = "empty-row";

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent =
            "No expenses yet. Add your first expense.";

        row.appendChild(cell);

        expenseList.appendChild(row);

    } else {

        // Loop through all expense records.
        for (let i = 0; i < expenses.length; i++) {

            const expense = expenses[i];

            // Create a new table row.
            const row = document.createElement("tr");


            // Create the description column.
            const descriptionCell =
                document.createElement("td");

            descriptionCell.textContent =
                expense.description;


            // Create the category column.
            const categoryCell =
                document.createElement("td");

            categoryCell.textContent =
                expense.category;


            // Create the amount column.
            const amountCell =
                document.createElement("td");

            amountCell.textContent =
                formatMoney(expense.amount);


            // Create the action column.
            const actionCell =
                document.createElement("td");


            // Create the delete button.
            const deleteButton =
                document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "delete-button";

            deleteButton.textContent = "Delete";


            // Add a click event to delete the expense.
            deleteButton.setAttribute(
                "aria-label",
                "Delete " + expense.description
            );

            deleteButton.addEventListener("click", function() {

                deleteExpense(expense.id);

            });


            // Add all columns to the row.
            actionCell.appendChild(deleteButton);

            row.append(
                descriptionCell,
                categoryCell,
                amountCell,
                actionCell
            );


            // Display the row on the webpage.
            expenseList.appendChild(row);

        }

    }


    // 8. USE CONDITIONALS TO PROVIDE BUDGET FEEDBACK

    if (monthlyBudget <= 0) {

        showMessage(
            "Set a budget to begin tracking your spending.",
            ""
        );

    }

    else if (total > monthlyBudget) {

        showMessage(
            "You have exceeded your budget by " +
            formatMoney(total - monthlyBudget) +
            ". Review your spending.",
            "danger"
        );

    }

    else if (total === monthlyBudget) {

        showMessage(
            "You have used your entire budget. Avoid additional spending.",
            "warning"
        );

    }

    else if (total >= monthlyBudget * 0.8) {

        showMessage(
            "Careful: you have used at least 80% of your budget.",
            "warning"
        );

    }

    else {

        showMessage(
            "Good work! Your spending is within your budget.",
            ""
        );

    }

}


// 9. DELETE INDIVIDUAL EXPENSES

function deleteExpense(id) {

    // Find the position of the expense in the array.
    const expenseIndex = expenses.findIndex(
        function(expense) {

            return expense.id === id;

        }
    );


    // Check whether the expense exists.
    if (expenseIndex !== -1) {

        // Remove the expense from the array.
        expenses.splice(expenseIndex, 1);

        // Update the dashboard.
        renderDashboard();

    }

}


// 10. CLEAR ALL EXPENSE RECORDS

clearExpensesButton.addEventListener("click", function() {

    // Check whether there are expenses to delete.
    if (expenses.length === 0) {

        showMessage(
            "There are no expenses to clear.",
            "warning"
        );

        return;

    }


    // Ask the user to confirm the action.
    const shouldClear = window.confirm(
        "Are you sure you want to delete all expense records?"
    );


    // Clear the array if the user confirms.
    if (shouldClear) {

        expenses.length = 0;

        // Refresh the dashboard.
        renderDashboard();

    }

});


// 11. DISPLAY FEEDBACK MESSAGES ON THE WEBPAGE

function showMessage(message, type) {

    budgetMessage.textContent = message;

    budgetMessage.className = "feedback";


    // Apply the appropriate message style.
    if (type) {

        budgetMessage.classList.add(type);

    }

}


// 12. DISPLAY THE INITIAL DASHBOARD

renderDashboard();


// ==========================================
// END OF SPENDWISE WEEK 6 JAVASCRIPT PROJECT
// ==========================================
