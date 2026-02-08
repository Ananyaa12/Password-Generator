const passwordField = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lenValue = document.getElementById("lenValue");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const entropyText = document.getElementById("entropyText");
const crackTime = document.getElementById("crackTime");
const historyList = document.getElementById("history");

lengthSlider.oninput = () => {
    lenValue.textContent = lengthSlider.value;
    generatePassword();
};

document.querySelectorAll("input[type=checkbox]").forEach(cb =>
    cb.onchange = generatePassword
);

window.onload = generatePassword;

function generatePassword() {
    let length = +lengthSlider.value;
    let chars = "";
    let sets = [];

    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const number = "0123456789";
    const symbol = "!@#$%^&*()";

    if (document.getElementById("upper").checked) sets.push(upper);
    if (document.getElementById("lower").checked) sets.push(lower);
    if (document.getElementById("number").checked) sets.push(number);
    if (document.getElementById("symbol").checked) sets.push(symbol);

    if (sets.length === 0) return;

    let password = "";

    // Mandatory rule
    sets.forEach(set => password += set[Math.floor(Math.random() * set.length)]);

    chars = sets.join("");

    if (document.getElementById("exclude").checked) {
        chars = chars.replace(/[O0Il]/g, "");
    }

    while (password.length < length) {
        let ch = chars[Math.floor(Math.random() * chars.length)];
        if (document.getElementById("norepeat").checked && password.includes(ch)) continue;
        password += ch;
    }

    password = password.split('').sort(() => 0.5 - Math.random()).join('');
    passwordField.value = password;

    updateStrength(password, chars.length);
    saveHistory(password);
}

function updateStrength(password, poolSize) {
    let entropy = Math.log2(Math.pow(poolSize, password.length));
    entropyText.textContent = `Entropy: ${entropy.toFixed(1)} bits`;

    if (entropy < 40) {
        strengthBar.style.width = "30%";
        strengthBar.style.background = "red";
        strengthText.textContent = "Weak";
        crackTime.textContent = "Crack Time: Minutes";
    } else if (entropy < 60) {
        strengthBar.style.width = "60%";
        strengthBar.style.background = "orange";
        strengthText.textContent = "Medium";
        crackTime.textContent = "Crack Time: Days";
    } else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthText.textContent = "Strong";
        crackTime.textContent = "Crack Time: Years";
    }
}

function copyPassword() {
    navigator.clipboard.writeText(passwordField.value);
    showToast("Password Copied!");
}

function togglePassword() {
    passwordField.type = passwordField.type === "password" ? "text" : "password";
}

function clearAll() {
    passwordField.value = "";
    strengthBar.style.width = "0%";
}

function downloadPassword() {
    const blob = new Blob([passwordField.value], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "password.txt";
    a.click();
}

function saveHistory(pwd) {
    let history = JSON.parse(localStorage.getItem("pwdHistory")) || [];
    history.unshift(pwd);
    history = history.slice(0, 5);
    localStorage.setItem("pwdHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    let history = JSON.parse(localStorage.getItem("pwdHistory")) || [];
    historyList.innerHTML = history.map(p => `<li>${p}</li>`).join("");
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.style.display = "block";
    setTimeout(() => toast.style.display = "none", 1500);
}
function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

function changeTheme(theme) {
    document.body.className = document.body.className
        .replace(/theme-\w+/g, "");
    document.body.classList.add("theme-" + theme);
}


document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};
