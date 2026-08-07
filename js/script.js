// Get elements
const salaryInput = document.getElementById("salary");
const daysInput = document.getElementById("daysInMonth");
const leavesInput = document.getElementById("leaves");

const calculateBtn = document.getElementById("calculateBtn");

const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const resultSalary = document.getElementById("resultSalary");
const resultDays = document.getElementById("resultDays");
const resultLeaves = document.getElementById("resultLeaves");

const perDaySalary = document.getElementById("perDaySalary");
const leaveDeduction = document.getElementById("leaveDeduction");
const payableSalary = document.getElementById("payableSalary");


// Calculate Salary
calculateBtn.addEventListener("click", function () {

    // Get values
    const salary = parseFloat(salaryInput.value);
    const daysInMonth = parseFloat(daysInput.value);
    const leaves = parseFloat(leavesInput.value);


    // Validation
    if (isNaN(salary) || salary <= 0) {
        showError("Please enter a valid salary.");
        return;
    }

    if (
        isNaN(daysInMonth) ||
        daysInMonth < 1 ||
        daysInMonth > 31
    ) {
        showError("Please enter valid days between 1 and 31.");
        return;
    }

    if (isNaN(leaves) || leaves < 0) {
        showError("Please enter valid number of leaves.");
        return;
    }

    if (leaves > daysInMonth) {
        showError("Leaves cannot be greater than the number of days in the month.");
        return;
    }


    // Calculation
    const dailySalary = salary / daysInMonth;

    const deduction = dailySalary * leaves;

    const finalSalary = salary - deduction;


    // Display results
    resultSalary.textContent = formatCurrency(salary);

    resultDays.textContent = daysInMonth;

    resultLeaves.textContent = leaves;

    perDaySalary.textContent = formatCurrency(dailySalary);

    leaveDeduction.textContent = formatCurrency(deduction);

    payableSalary.textContent = formatCurrency(finalSalary);


    // Show result
    errorMessage.classList.add("d-none");
    result.classList.remove("d-none");

});


// Currency formatter
function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(amount);

}


// Show error
function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("d-none");

    result.classList.add("d-none");
}
