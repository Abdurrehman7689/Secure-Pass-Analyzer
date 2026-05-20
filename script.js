const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

lengthSlider.addEventListener("input", () => {
  lengthValue.innerText = lengthSlider.value;
});

function generatePassword() {

  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+";

  let chars = "";

  if (document.getElementById("uppercase").checked)
    chars += uppercase;

  if (document.getElementById("lowercase").checked)
    chars += lowercase;

  if (document.getElementById("numbers").checked)
    chars += numbers;

  if (document.getElementById("symbols").checked)
    chars += symbols;

  let password = "";

  for (let i = 0; i < lengthSlider.value; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  document.getElementById("password").value = password;
}

function copyPassword() {
  const password = document.getElementById("password");

  password.select();
  navigator.clipboard.writeText(password.value);

  alert("Password copied!");
}

const checkPassword = document.getElementById("checkPassword");

checkPassword.addEventListener("input", checkStrength);

function checkStrength() {

  const password = checkPassword.value;

  const strengthBar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");
  const crackTime = document.getElementById("crackTime");

  let strength = 0;

  if (password.length > 7) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  switch(strength) {

    case 0:
      strengthBar.style.width = "0%";
      strengthText.innerText = "Strength:";
      crackTime.innerText = "";
      break;

    case 1:
      strengthBar.style.width = "25%";
      strengthBar.style.background = "red";
      strengthText.innerText = "Strength: Weak";
      crackTime.innerText = "Estimated crack time: Minutes";
      break;

    case 2:
      strengthBar.style.width = "50%";
      strengthBar.style.background = "orange";
      strengthText.innerText = "Strength: Medium";
      crackTime.innerText = "Estimated crack time: Days";
      break;

    case 3:
      strengthBar.style.width = "75%";
      strengthBar.style.background = "yellow";
      strengthText.innerText = "Strength: Strong";
      crackTime.innerText = "Estimated crack time: Months";
      break;

    case 4:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "lime";
      strengthText.innerText = "Strength: Very Strong";
      crackTime.innerText = "Estimated crack time: Years";
      break;
  }
}

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});