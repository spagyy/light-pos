
const form = document.getElementById("calculatorForm");

const ageInput = document.getElementById("age");
const studentInput = document.getElementById("student");
const dayInput = document.getElementById("day");

const error = document.getElementById("error");
const result = document.getElementById("result");

const subtotalOutput = document.getElementById("subtotal");
const discountOutput = document.getElementById("discountAmount");
const totalOutput = document.getElementById("total");

function basePriceFor(day) {

    if (day === "weekday") {
        return 200;
    }

    if (day === "weekend") {
        return 250;
    }

    throw new Error("Neplatný den návštěvy.");
}

function priceFor(age, isStudent, day) {

    if (!Number.isInteger(age) || age < 0) {
        throw new Error("Věk musí být celé číslo větší nebo rovno 0.");
    }

    if (typeof isStudent !== "boolean") {
        throw new Error("Neplatný studentský status.");
    }

    const basePrice = basePriceFor(day);

    let discount = 0;

    if (age < 6) {
        discount = 100;
    } else if (age <= 17) {
        discount = 50;
    } else if (age <= 26 && isStudent) {
        discount = 25;
    } else if (age >= 65) {
        discount = 30;
    }

    const total = basePrice - (basePrice * discount / 100);

    return total;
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

    const ageText = ageInput.value.trim();

    if (ageText === "") {
        error.textContent = "Vyplň věk návštěvníka.";
        return;
    }

    const age = Number(ageText);
    const isStudent = studentInput.checked;
    const day = dayInput.value;

    try {

        const subtotal = basePriceFor(day);

        const total = priceFor(age, isStudent, day);

        const discountAmount = subtotal - total;

        subtotalOutput.textContent = formatPrice(subtotal);

        discountOutput.textContent = formatPrice(discountAmount);

        totalOutput.textContent = formatPrice(total);

        result.style.display = "block";

    } catch (errorMessage) {

        error.textContent = errorMessage.message;

    }

});
