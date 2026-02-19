// DOM references (NO implicit globals)
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const submitBtn = document.getElementById("submitBtn");

const phoneRegex = /^[6-9]\d{9}$/;

// Toggle password visibility (reusable UX helper)
document.querySelectorAll(".toggle").forEach(icon => {
    icon.addEventListener("click", () => {
        const input = document.getElementById(icon.dataset.target);
        // similar to ternary condition -- condition ? 1st : 2nd
        input.type = input.type === "password" ? "text" : "password";
        icon.textContent = input.type === "password" ? "👁" : "🙈";
    });
});

// // Live validation logic
// function validateForm() {
//     let valid = true;

//     if (nameInput.value.trim() === "") valid = false;
//     if (!phoneRegex.test(phoneInput.value)) valid = false;
//     if (passwordInput.value.length < 6) valid = false;
//     if (passwordInput.value !== confirmInput.value) valid = false;

//     submitBtn.disabled = !valid;
//     submitBtn.classList.toggle("enabled", valid);
//     submitBtn.classList.toggle("disabled", !valid);
// }

// // Attach listeners
// [nameInput, phoneInput, passwordInput, confirmInput]
//     .forEach(el => el.addEventListener("input", validateForm));

// // Submit handler
// document.getElementById("signupForm").addEventListener("submit", e => {
//     e.preventDefault();

//     // Normally API call here
//     localStorage.setItem("auth_token", "dummy");

//     window.location.href = "login.html";
// });
