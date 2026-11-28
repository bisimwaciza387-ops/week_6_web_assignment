
# SpendWise – Week 6 Interactive Budget Tracker

## 1. Project Overview

SpendWise is a personal budgeting application designed to help users manage their money by recording expenses, setting monthly budgets, calculating total spending, and monitoring their remaining balance.

This week's improvements focus on making the application interactive using JavaScript.

The application allows users to enter expenses, view records, delete expenses, and receive feedback depending on their spending habits.

## 2. Improvements Made This Week

The following improvements were made to SpendWise:

- Added a form for setting a monthly budget.
- Added an expense form for recording purchases.
- Added expense categories such as Food, Transport, Shopping, Bills, Education, and Other.
- Created a dashboard showing monthly budget, total expenses, and remaining balance.
- Added a dynamic expense records table.
- Added the ability to delete individual expenses.
- Added a Clear All button to remove all expense records.
- Added feedback messages to warn users when they approach or exceed their budget.
- Improved the application design to make it responsive on different screen sizes.

## 3. How Conditionals Are Used

Conditional statements are used to make decisions based on user input and budgeting information.

The project uses if, else if, and else statements to evaluate different situations.

For example:

- If the user enters an invalid budget, the application displays an error message.
- If total expenses exceed the budget, an overspending warning appears.
- If the user spends the entire budget, the application displays a warning.
- If spending reaches 80% of the budget, a caution message is displayed.
- If spending remains below the warning level, the application confirms that spending is within budget.

These conditions help users make better financial decisions.

## 4. How Arrays Are Used

Arrays are used to store and manage multiple expense records.

The project uses an array called expenses to store expense information.

Each expense is stored as an object containing:

- ID
- Description
- Amount
- Category

The push() method adds new expenses to the array.

The splice() method removes individual expense records.

The application also uses the array length property to clear all expense records.

Using arrays makes it easier to manage multiple expenses instead of creating separate variables for every purchase.

## 5. How Loops Are Used

The project uses for loops to process expense records.

The first loop calculates the total amount spent by going through every expense in the array and adding the amounts together.

The second loop displays all stored expenses in the expense records table.

Loops make the application more efficient because the same instructions can process many records automatically.

## 6. How the DOM Is Updated

DOM manipulation allows JavaScript to update the webpage dynamically.

The project uses methods such as:

- document.getElementById()
- document.createElement()
- appendChild()
- textContent
- classList.toggle()

These methods help update the dashboard, create expense table rows, display budget information, and show feedback messages.

The renderDashboard() function updates the displayed information whenever the budget or expense records change.

This allows users to see updated information directly on the webpage without refreshing the browser.

## 7. How User Interactions Are Handled Through Events

The application uses event listeners to respond to user actions.

The following events are implemented:

1. Submit event: Used when setting a monthly budget.
2. Submit event: Used when adding a new expense.
3. Click event: Used when deleting an individual expense.
4. Click event: Used when clearing all expense records.

The addEventListener() method connects user actions to JavaScript functions.

When a user performs an action, the application processes the information, updates the expense array, and refreshes the dashboard.

## 8. Challenges Encountered and How They Were Resolved

One challenge I encountered was calculating total expenses when users added multiple records. I resolved this by using a for loop to go through the expenses array and calculate the total amount.

Another challenge was ensuring that the dashboard displayed the latest information after adding or deleting expenses. I solved this by creating a reusable renderDashboard() function that updates the webpage whenever changes occur.

I also encountered challenges with validating user input. I resolved these by using conditional statements to ensure that users enter valid descriptions, categories, and amounts before expenses are stored.

Another challenge was displaying appropriate feedback when users exceeded their monthly budget. I solved this by comparing total expenses with the monthly budget using if and else if statements.

These challenges helped me understand how JavaScript concepts work together to create an interactive application.

## 9. How to Run the Project

1. Download or clone the SpendWise repository.
2. Open the project folder.
3. Ensure that index.html, style.css, and script.js are in the same folder.
4. Open index.html in a web browser.
5. Enter a monthly budget.
6. Add expenses using the expense form.
7. View the updated dashboard and expense records.
8. Test the Delete and Clear All buttons.

## 10. Testing Checklist

- [ ] Set a valid monthly budget.
- [ ] Test an invalid or zero budget.
- [ ] Add multiple expense records.
- [ ] Check whether total expenses update correctly.
- [ ] Check whether the remaining balance updates correctly.
- [ ] Test the 80% budget warning.
- [ ] Test the overspending warning.
- [ ] Delete an individual expense.
- [ ] Clear all expense records.
- [ ] Test the application on a mobile-sized screen.

## 11. Technologies Used

- HTML5
- CSS3
- JavaScript

JavaScript concepts implemented:

- Variables
- Arrays
- Objects
- Conditional statements
- Loops
- Functions
- DOM manipulation
- Event listeners

## 12. Conclusion

This week's improvements have transformed SpendWise into a more interactive budgeting application.

Through the use of JavaScript, I learned how to store multiple expense records, process information using loops, make decisions using conditional statements, update webpage content through DOM manipulation, and respond to user actions using event listeners.

The project has improved my understanding of how HTML, CSS, and JavaScript work together to create functional and user-friendly web applications.
