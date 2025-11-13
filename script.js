document.getElementById('signInForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const button = document.querySelector('.sign-in-btn');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Add loading animation page
    button.textContent = '';
    button.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        button.classList.remove('loading');
        button.textContent = 'Success!';
        button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
        
        // Reset after 2 seconds
        setTimeout(() => {
            button.textContent = 'Sign In';
            button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }, 2000);
    }, 1500);
});