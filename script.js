const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get form input values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;


    // Form input validations

    // Name validation
    if (fullName === "") {
        alert("Full Name casnnot be empty.");
        return;
    }

    const nameLength = fullName.split(" ");

    if (nameLength.length < 2) {
        alert("Full Name must contain at least 2 words.");
        return;
    }

    // Email validation
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(pattern)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password validation
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).{8,}$/;

    if (!password.match(passwordPattern)) {
        alert(
          "Password must be at least 8 characters long and contain an uppercase letter, a number, and a special character."
        );
        return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        alert("Password does not match");
        return;
    }

    // Age validation
    if (age < 18) {
        alert("You must be 18 years or older.");
        return;
    }

    // Success message
    alert("Registration Successful");
});