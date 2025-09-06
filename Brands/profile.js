// Function to update header based on login status
function updateHeader() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const profileLink = document.getElementById('profile-link');
    const logoutBtn = document.getElementById('logout-btn');

    if (isLoggedIn) {
        // If logged in, hide sign-up and login buttons, show profile and logout
        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';
        if (profileLink) profileLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
    } else {
        // If logged out, show sign-up and login buttons, hide profile and logout
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (signupBtn) signupBtn.style.display = 'inline-block';
        if (profileLink) profileLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Function to handle logout
function handleLogout() {
    localStorage.setItem('isLoggedIn', 'false');
    updateHeader();
    alert('You have been logged out.');
    // Optionally redirect to home page
    // window.location.href = 'index.html';
}

// Add event listeners on initial page load
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    updateHeader(); // Call on initial page load
});