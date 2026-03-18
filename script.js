const form = document.getElementById("registrationForm");
const firstName = document.getElementById("firstName");
const middleName = document.getElementById("middleName");
const lastName = document.getElementById("lastName");
const course = document.getElementById("course");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const gender = document.getElementsByName("gender");
const terms = document.getElementById("terms");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

const nameRegex = /^[A-Za-z]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

function formatName(value) {
  return value.toLowerCase().replace(/[^a-z\s]/g, "").replace(/\b\w/g, char => char.toUpperCase());
}

[firstName, middleName, lastName].forEach(input => {
  input.addEventListener("input", () => input.value = formatName(input.value));
});

password.addEventListener("input", () => {
  let val = password.value;
  let strength = 0;
  if (val.length >= 8) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/\d/.test(val)) strength++;
  if (/[@$!%*?&]/.test(val)) strength++;

  switch(strength) {
    case 1:
      strengthFill.style.width = "25%";
      strengthFill.style.background = "red";
      strengthText.textContent = "Weak";
      break;
    case 2:
      strengthFill.style.width = "50%";
      strengthFill.style.background = "orange";
      strengthText.textContent = "Fair";
      break;
    case 3:
      strengthFill.style.width = "75%";
      strengthFill.style.background = "blue";
      strengthText.textContent = "Good";
      break;
    case 4:
      strengthFill.style.width = "100%";
      strengthFill.style.background = "green";
      strengthText.textContent = "Strong";
      break;
    default:
      strengthFill.style.width = "0%";
      strengthText.textContent = "";
  }
});

form.addEventListener("submit", function(e) {
  e.preventDefault();
  let isValid = true;
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  if (!nameRegex.test(firstName.value)) { showError(firstName, "Only letters allowed"); isValid = false; }
  if (middleName.value && !nameRegex.test(middleName.value)) { showError(middleName, "Only letters allowed"); isValid = false; }
  if (!nameRegex.test(lastName.value)) { showError(lastName, "Only letters allowed"); isValid = false; }
  if (course.value === "") { showError(course, "Please select a course"); isValid = false; }
  if (!passwordRegex.test(password.value)) { showError(password, "Min 8 chars, 1 uppercase, 1 number, 1 special char"); isValid = false; }
  if (password.value !== confirmPassword.value) { showError(confirmPassword, "Passwords do not match"); isValid = false; }

  let genderSelected = false;
  gender.forEach(g => { if (g.checked) genderSelected = true; });
  if (!genderSelected) { showError(gender[0], "Select gender"); isValid = false; }
  if (!terms.checked) { showError(terms, "You must accept terms"); isValid = false; }

  if (isValid) {
    alert("Registration Successful 🎉");
    form.reset();
    strengthFill.style.width = "0%";
    strengthText.textContent = "";
  }
});

function showError(input, message) {
  const formGroup = input.closest(".form-group");
  formGroup.querySelector(".error").textContent = message;
}

function togglePassword(id) {
  const input = document.getElementById(id);
  const eye = input.nextElementSibling;
  if (input.type === "password") {
    input.type = "text";
    eye.style.color = "green";
  } else {
    input.type = "password";
    eye.style.color = "#007BFF";
  }
}