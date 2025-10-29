var email = document.getElementById("email");
var password = document.getElementById("password");
var signin = [];

if (localStorage.getItem("user") != null) {
  signin = JSON.parse(localStorage.getItem("user"));
}

function login() {
  var emailValue = email.value.trim();
  var passwordValue = password.value.trim();

  if (emailValue === "" || passwordValue === "") {
    document.getElementById("incorrect").innerHTML =
      '<span class="text-danger m-3">All inputs are required</span>';
    return;
  }

  var isValid = false;

  for (var i = 0; i < signin.length; i++) {
    if (
      signin[i].email.toLowerCase() === emailValue.toLowerCase() &&
      signin[i].password === passwordValue
    ) {
      localStorage.setItem("WelcomeUsername", JSON.stringify(signin[i].Name));
      window.location.href = "login.html";
      isValid = true;
      break;
    }
  }

  if (!isValid) {
    document.getElementById("incorrect").innerHTML =
      '<span class="text-danger m-3">Incorrect email or password</span>';
  }
}
