// Protect page
if (!localStorage.getItem("auth_token")) {
    window.location.href = "login.html";
}

// DOM references
const producedInput = document.getElementById("produced");
const soldInput = document.getElementById("sold");
const rateInput = document.getElementById("rate");
const remainingInput = document.getElementById("remaining");
const submitBtn = document.getElementById("submitBtn");

// Error helpers (UX clarity)
function showError(input, errorEl, message) {
    input.classList.add("input-error");
    errorEl.textContent = message;
}

function clearError(input, errorEl) {
    input.classList.remove("input-error");
    errorEl.textContent = "";
}

// Business logic
function calculateRemaining() {
    const produced = Number(producedInput.value);
    const sold = Number(soldInput.value);
    remainingInput.value =
        produced >= sold ? produced - sold : "";
}

// Validation
function validateForm() {
    let valid = true;

    if (producedInput.value <= 0) valid = false;
    if (soldInput.value < 0 || soldInput.value > producedInput.value) valid = false;
    if (rateInput.value <= 0) valid = false;

    submitBtn.disabled = !valid;
    submitBtn.classList.toggle("enabled", valid);
    submitBtn.classList.toggle("disabled", !valid);
}

// Attach listeners
[producedInput, soldInput].forEach(i =>
    i.addEventListener("input", () => {
        calculateRemaining();
        validateForm();
    })
);

rateInput.addEventListener("input", validateForm);

// Submit
document.getElementById("dailyForm").addEventListener("submit", e => {
    e.preventDefault();

    const data = {
        milk_produced: producedInput.value,
        previously_sold: soldInput.value,
        to_be_sold: remainingInput.value,
        rate: rateInput.value,
        date: new Date().toISOString().split("T")[0]
    };

    console.log("Daily Entry:", data);
    submitBtn.textContent = "Saved ✓";
    submitBtn.disabled = true;
});
