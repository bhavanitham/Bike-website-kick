document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // Basic validation checks
    if (email === '') {
        alert('Please enter your email address.');
        return;
    }

    if (password === '') {
        alert('Please enter your password.');
        return;
    }

    // In a real application, you would send this data to a server for authentication.
    // For this example, we'll just show a success message.
    alert('Log in successful!');

    // Example of what would happen in a real application:
    /*
    const formData = {
        email: email,
        password: password
    };
    
    fetch('/api/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            // Handle server-side errors, like incorrect credentials
            throw new Error('Incorrect email or password.');
        }
        return response.json();
    })
    .then(data => {
        console.log('Login successful:', data);
        // Store user token/session and redirect to dashboard
        // window.location.href = '/dashboard.html';
    })
    .catch((error) => {
        console.error('Error:', error);
        alert(error.message); // Display the error message to the user
    });
    */
});