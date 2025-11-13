let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");
let signUp = document.querySelector("#signUpBtn");
let requiredInputs = document.querySelector("#inputsRequired");
let successMsg = document.querySelector("#success");
let users = [];

if (JSON.parse(localStorage.getItem("allUsers"))) {
  users = JSON.parse(localStorage.getItem("allUsers"));
}

function clearFormInputs() {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
}

function addUser() {
  if (
    nameInput.value != "" &&
    emailInput.value != "" &&
    passwordInput.value != "" &&
    validateuserData(nameInput) &&
    validateuserData(emailInput) &&
    validateuserData(passwordInput)
  ) {
    let user = {
      name: nameInput.value,
      email: emailInput.value,
      password: passwordInput.value,
    };
    users.push(user);
    localStorage.setItem("allUsers", JSON.stringify(users));
    clearFormInputs();
    successMsg.classList.replace("d-none", "d-block");
    requiredInputs.classList.replace("d-block", "d-none");
    window.location.href = "../index.html";
  } else {
    successMsg.classList.replace("d-block", "d-none");
    requiredInputs.classList.replace("d-none", "d-block");
  }
}

signUp.addEventListener("click", addUser);

function validateuserData(element) {
  let regex = {
    name: /^[a-zA-Z0-9_]{3,15}$/,
    email: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
    password: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
  };
  var isValid = regex[element.id].test(element.value);
  if (isValid) {
    if (element == emailInput) {
      if (emailExists(element)) {
        element.nextElementSibling.classList.replace("d-block", "d-none");
        return false;
      }
    }
    element.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  } else {
    element.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}

nameInput.addEventListener("input", function () {
  validateuserData(this);
});
emailInput.addEventListener("input", function () {
  validateuserData(this);
});
passwordInput.addEventListener("input", function () {
  validateuserData(this);
});

function emailExists(emailInput) {
  let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
  let emailExists = false;
  for (let i = 0; i < allUsers.length; i++) {
    if (emailInput.value === allUsers[i].email) {
      emailExists = true;
      break;
    }
  }
  if (emailExists) {
    emailInput.nextElementSibling.nextElementSibling.classList.replace(
      "d-none",
      "d-block"
    );
    return true;
  } else {
    emailInput.nextElementSibling.nextElementSibling.classList.replace(
      "d-block",
      "d-none"
    );
    return false;
  }
}
