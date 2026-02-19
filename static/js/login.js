const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

const phoneRegex = /^[6-9]\d{9}$/;

// Password toggle
document.querySelector(".toggle").addEventListener("click", e => {
    const input = passwordInput;
    input.type = input.type === "password" ? "text" : "password";
    e.target.textContent = input.type === "password" ? "👁" : "🙈";
});

