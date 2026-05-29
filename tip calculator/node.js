const billAmountElement = document.getElementById("billAmount");
const percentageTipElement = document.getElementById("percentageTip");
const tipAmountElement = document.getElementById("tipAmount");
const totalAmountElement = document.getElementById("totalAmount");
const errorMessagetextElement = document.getElementById("errorMessage");

tipAmountElement.value = "0.00";
totalAmountElement.value = "0.00";

function calculatedTip() {
    const inputNumber = Number.parseFloat(billAmountElement.value);
    const percentage = Number.parseFloat(percentageTipElement.value);

    if (Number.isNaN(inputNumber) || inputNumber < 0) {
        errorMessagetextElement.textContent = "Please enter a valid bill amount.";
        return;
    }

    if (Number.isNaN(percentage) || percentage < 0) {
        errorMessagetextElement.textContent = "Please enter a valid tip percentage.";
        return;
    }

    errorMessagetextElement.textContent = "";

    const calculatedTip = (percentage / 100) * inputNumber;
    const calculatedTotal = inputNumber + calculatedTip;

    tipAmountElement.value = calculatedTip.toFixed(2);
    totalAmountElement.value = calculatedTotal.toFixed(2);
}