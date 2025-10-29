var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var messageDiv = document.getElementById("incorrect");

var users = [];

if (localStorage.getItem("user") != null) {
    users = JSON.parse(localStorage.getItem("user"));
}

function signup() {
    var nameValue = nameInput.value.trim();
    var emailValue = emailInput.value.trim();
    var passwordValue = passwordInput.value.trim();

    if (nameValue === "" || emailValue === "" || passwordValue === "") {
        messageDiv.innerHTML = '<span class="text-danger m-3">All inputs are required</span>';
        return;
    }

    if (!validateEmail(emailValue)) {
        messageDiv.innerHTML = '<span class="text-danger m-3">Invalid email format</span>';
        return;
    }

    if (isEmailExist(emailValue)) {
        messageDiv.innerHTML = '<span class="text-danger m-3">Email already exists</span>';
        return;
    }

    var user = {
        Name: nameValue,
        email: emailValue,
        password: passwordValue
    };

    users.push(user);
    localStorage.setItem("user", JSON.stringify(users));

    messageDiv.innerHTML = '<span class="text-success m-3"> Success</span>';

    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
}

function isEmailExist(email) {
    return users.some(user => user.email.toLowerCase() === email.toLowerCase());
}

function validateEmail(email) {
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return regex.test(email);
}
