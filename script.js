document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();   // Prevent form submission

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    // Clear previous errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    // Name validation
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    // Email validation using regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Invalid email format";
        valid = false;
    }

    // Message validation
    if (message === "") {
        document.getElementById("messageError").innerText = "Message is required";
        valid = false;
    }

    // If all inputs valid
    if (valid) {
        document.getElementById("successMsg").innerText = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    }
});