let loginEmail = document.querySelector("#loginEmail");
let loginPassword = document.querySelector("#loginPassword");
let login = document.querySelector("#loginBtn");
let inputsRequired = document.querySelector("#inputsRequired");
let incorrectInputs = document.querySelector("#incorrectInputs");
let users = JSON.parse(localStorage.getItem("allUsers")) || [];

function userLogin(list) {
  if (loginEmail.value != "" && loginPassword.value != "") {
    let found = false;
    for (let i = 0; i < list.length; i++) {
      if (loginEmail.value === list[i].email) {
        if (loginPassword.value === list[i].password) {
          found = true;
          localStorage.setItem("loggedInUser", list[i].name);
          break;
        }
      }
    }
    if (found) {
      incorrectInputs.classList.replace("d-block", "d-none");
      inputsRequired.classList.replace("d-block", "d-none");
      window.location.href = "pages/home.html";
    } else {
      incorrectInputs.classList.replace("d-none", "d-block");
      inputsRequired.classList.replace("d-block", "d-none");
    }
  } else {
    inputsRequired.classList.replace("d-none", "d-block");
    incorrectInputs.classList.replace("d-block", "d-none");
  }
}
login.addEventListener("click", function () {
  userLogin(users);
});
