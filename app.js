// THE SOCIAL SUITE CLIENT PORTAL

// Welcome message
console.log("Welcome to The Social Suite Client Portal!");

// Get the main portal buttons
const loginButton = document.querySelector(".login-btn");
const accessButton = document.querySelector(".primary-btn");

// Handle the client login button
if (loginButton) {
    loginButton.addEventListener("click", function(event) {
        event.preventDefault();

        alert("Client login functionality is coming soon!");
    });
}

// Handle the portal access button
if (accessButton) {
    accessButton.addEventListener("click", function(event) {
        event.preventDefault();

        alert("Your client portal is currently being developed.");
    });
}
