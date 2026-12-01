
const form = document.getElementById("calculatorForm");

const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");
const discountInput = document.getElementById("discount");

const error = document.getElementById("error");
const result = document.getElementById("result");
const totalOutput = document.getElementById("total");

function calculateTotal(price, quantity, discount) {

    if (!Number.isFinite(price) || price < 0) {
        return "Cena musí být číslo větší nebo rovno 0.";
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        return "Počet kusů musí být celé číslo větší nebo rovno 1.";
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
        return "Sleva musí být číslo od 0 do 100.";
    }

    const subtotal = price * quantity;

    const discountAmount = subtotal * discount / 100;

    const total = subtotal - discountAmount;

    return {
        subtotal: subtotal,
        discountAmount: discountAmount,
        total: total
    };
}

function formatPrice(number) {

    return new Intl.NumberFormat("cs-CZ", {
        style: "currency",
        currency: "CZK"
    }).format(number);

}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    error.textContent = "";
    result.style.display = "none";

    const priceText = priceInput.value.trim();
    const quantityText = quantityInput.value.trim();
    const discountText = discountInput.value.trim();

    if (priceText === "" || quantityText === "" || discountText === "") {
        error.textContent = "Vyplň všechna vstupní pole.";
        return;
    }

    const price = Number(priceText);
    const quantity = Number(quantityText);
    const discount = Number(discountText);

    const calculation = calculateTotal(price, quantity, discount);

    if (typeof calculation === "string") {
        error.textContent = calculation;
        return;
    }

    totalOutput.textContent = formatPrice(calculation.total);

    result.style.display = "block";

});
