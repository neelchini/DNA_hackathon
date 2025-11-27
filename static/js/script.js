// Navigation System
function navTo(pageId) {
    window.location.href = `/${pageId.replace('-', '_')}`;
}

// Auth Tab Switching
function switchAuthTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if(tab === 'login') {
        document.getElementById('login-form').classList.remove('hidden');
        document.getElementById('signup-form').classList.add('hidden');
    } else {
        document.getElementById('login-form').classList.add('hidden');
        document.getElementById('signup-form').classList.remove('hidden');
    }
}

// Login Function
async function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.querySelector('input[name="role"]:checked').value;
    
    if (!username || !password) {
        alert('Please enter both username and password');
        return;
    }
    
    try {
        const response = await fetch('/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&role=${encodeURIComponent(role)}`
        });
        
        const data = await response.json();
        
        if (data.success) {
            window.location.href = '/dashboard';
        } else {
            alert('Login failed: ' + (data.message || 'Invalid credentials'));
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
}

// Signup Function (for demo)
function handleSignup() {
    alert('Signup functionality would be implemented here. For demo, please use:\n\nUsername: mother\nPassword: mother123\n\nor\n\nUsername: chw\nPassword: chw123');
    // Switch to login tab for demo
    switchAuthTab('login');
}

// Language Toggle
let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'bn' : 'en';
    
    document.querySelectorAll('[data-en]').forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });
}

// Health Data Management
function updateDoctorInfo() {
    const pregnancyWeek = prompt("Current Pregnancy Week:", "24");
    const weight = prompt("Current Weight (kg):", "65.5");
    
    if (pregnancyWeek && weight) {
        alert('Health data updated successfully!');
    }
}

function findNearbyDoctors() {
    alert('Finding nearby gynecologists...\n\nDr. A. Rahman - 1.2km\nDr. S. Ahmed - 2.1km\nDr. M. Khan - 3.5km');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('m❤️m Maternal Health App initialized');
    
    // Set focus on username field on page load
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.focus();
    }
});