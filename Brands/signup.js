document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Basic validation checks
    if (name === '') {
        alert('Please enter your full name.');
        return;
    }

    if (email === '') {
        alert('Please enter your email address.');
        return;
    }

    if (password === '') {
        alert('Please enter a password.');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
        return;
    }

    //add more complex validation logic here (e.g., password strength)

    // If validation passes, you can proceed with the form submission
    // For this example, we'll just show a success message
    alert('Sign up successful!');

    // In a real application, you would send this data to a server
    // For example:
    /*
    const formData = {
        name: name,
        email: email,
        password: password
    };
    
    fetch('/api/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        // Redirect to a new page or show a success message
    })
    .catch((error) => {
        console.error('Error:', error);
        // Show an error message to the user
    });
    */
});
