// Backend server URL
const API_BASE_URL = "http://127.0.0.1:3000";

// Get HTML elements for tabs, forms, and messages
const showLoginTab = document.getElementById("showLoginTab");
const showRegisterTab = document.getElementById("showRegisterTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authMessage = document.getElementById("authMessage");

// Display a success or error message inside #authMessage
function showMessage(text, type) {
    authMessage.textContent = text;
    authMessage.className = `message ${type}`;
}

// Hide and clear #authMessage
function clearMessage() {
    authMessage.textContent = "";
    authMessage.className = "message hidden";
}

// Switch UI to show the Login form
function switchToLogin(shouldClearMessage = true) {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    showLoginTab.classList.add("active");
    showRegisterTab.classList.remove("active");

    if (shouldClearMessage) {
        clearMessage();
    }
}

// Switch UI to show the Registration form
function switchToRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    showRegisterTab.classList.add("active");
    showLoginTab.classList.remove("active");
    clearMessage();
}

// Handle tab clicks
showLoginTab.addEventListener("click", () => switchToLogin(true));
showRegisterTab.addEventListener("click", switchToRegister);

// Handle user registration form submission
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || "Registration failed.", "error");
            return;
        }

        // Clear the form, switch to Login, and show success message
        registerForm.reset();
        switchToLogin(false);
        showMessage(
            data.message || "Registration successful! Please log in.",
            "success"
        );
    } catch (error) {
        console.error("Registration error:", error);
        showMessage(
            "Unable to connect to the server. Make sure the backend is running.",
            "error"
        );
    }
});

// Handle user login form submission
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearMessage();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            showMessage(data.message || "Invalid email or password.", "error");
            return;
        }

        // Redirect to dashboard after successful login
        window.location.href = "dashboard.html";
    } catch (error) {
        console.error("Login error:", error);
        showMessage(
            "Unable to connect to the server. Make sure the backend is running.",
            "error"
        );
    }
});

