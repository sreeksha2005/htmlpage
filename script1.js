document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');

    // Basic client-side validation
    if (username === '' || password === '') {
        errorMessage.textContent = 'Please enter both username and password.';
        return;
    }

    // Example: Simple hardcoded credentials for demonstration
    if (username === 'user' && password === 'password123') {
        errorMessage.textContent = ''; // Clear any previous error
        alert('Login successful!');
        // In a real application, you would typically redirect or handle authentication here
    } else {
        errorMessage.textContent = 'Invalid username or password.';
    }
});