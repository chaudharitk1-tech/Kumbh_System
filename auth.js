// Authentication and user management
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isAdmin = false;
        this.init();
    }
    
    init() {
        this.loadSession();
        this.setupEventListeners();
    }
    
    loadSession() {
        // Check if user is already logged in (from localStorage)
        const savedUser = localStorage.getItem('kumbh_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isAdmin = this.currentUser.role === 'admin';
            this.showDashboard();
        }
    }
    
    setupEventListeners() {
        // Phone number validation
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', this.validatePhoneNumber.bind(this));
        }
        
        // Email validation
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('blur', this.validateEmail.bind(this));
        }
    }
    
    validatePhoneNumber(event) {
        const phone = event.target.value.replace(/\D/g, '');
        event.target.value = phone.slice(0, 10);
        
        // Show validation feedback
        const isValid = phone.length === 10;
        event.target.style.borderColor = isValid ? '#38a169' : '#e53e3e';
    }
    
    validateEmail(event) {
        const email = event.target.value;
        if (!email) return true;
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(email);
        event.target.style.borderColor = isValid ? '#38a169' : '#e53e3e';
        
        return isValid;
    }
    
    login(phone, email, role) {
        // Validate inputs
        if (!phone || phone.length !== 10) {
            throw new Error('Please enter a valid 10-digit phone number');
        }
        
        if (email && !this.validateEmail({ target: { value: email } })) {
            throw new Error('Please enter a valid email address');
        }
        
        // Create user session
        this.currentUser = {
            phone,
            email: email || null,
            role: role || 'pilgrim',
            name: this.generateUserName(phone),
            loginTime: new Date().toISOString(),
            sessionId: this.generateSessionId()
        };
        
        this.isAdmin = role === 'admin';
        
        // Save to localStorage
        localStorage.setItem('kumbh_user', JSON.stringify(this.currentUser));
        
        // Log login event
        this.logEvent('login', { phone, role });
        
        return this.currentUser;
    }
    
    logout() {
        // Log logout event
        this.logEvent('logout', { phone: this.currentUser?.phone });
        
        // Clear session
        this.currentUser = null;
        this.isAdmin = false;
        localStorage.removeItem('kumbh_user');
        
        // Redirect to auth screen
        this.showAuthScreen();
    }
    
    generateUserName(phone) {
        // Generate a display name based on phone
        const names = ['Devotee', 'Pilgrim', 'Visitor', 'Seeker', 'Traveler'];
        const randomName = names[Math.floor(Math.random() * names.length)];
        return `${randomName} ${phone.slice(-4)}`;
    }
    
    generateSessionId() {
        return 'session_' + Math.random().toString(36).substr(2, 9);
    }
    
    showDashboard() {
        // Hide all screens
        document.querySelectorAll('.dashboard-screen, .auth-screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show appropriate dashboard
        if (this.isAdmin) {
            document.getElementById('adminDashboard').classList.add('active');
            this.initializeAdminDashboard();
        } else {
            document.getElementById('userDashboard').classList.add('active');
            this.initializeUserDashboard();
        }
    }
    
    showAuthScreen() {
        // Hide all screens
        document.querySelectorAll('.dashboard-screen, .auth-screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show auth screen
        document.getElementById('authScreen').classList.add('active');
        
        // Reset form
        this.resetAuthForm();
    }
    
    resetAuthForm() {
        const phoneInput = document.getElementById('phone');
        const emailInput = document.getElementById('email');
        
        if (phoneInput) phoneInput.value = '';
        if (emailInput) emailInput.value = '';
        
        // Reset role selection
        document.querySelectorAll('.role-option').forEach(option => {
            option.classList.remove('selected');
        });
        document.querySelector('.role-option[data-role="pilgrim"]').classList.add('selected');
    }
    
    initializeUserDashboard() {
        // Update user info in dashboard
        if (this.currentUser) {
            const userAvatar = document.querySelector('.user-avatar');
            const userName = document.querySelector('.user-details h4');
            const userPhone = document.querySelector('.user-details p');
            
            if (userName) userName.textContent = this.currentUser.name;
            if (userPhone) userPhone.textContent = `+91 ${this.currentUser.phone}`;
            
            // Set avatar color based on phone
            if (userAvatar) {
                const colors = ['#1a365d', '#2d9cdb', '#9b51e0', '#38a169', '#d69e2e'];
                const colorIndex = parseInt(this.currentUser.phone.slice(-1)) % colors.length;
                userAvatar.style.background = colors[colorIndex];
            }
        }
    }
    
    initializeAdminDashboard() {
        // Update admin info in dashboard
        if (this.currentUser) {
            const adminName = document.querySelector('.admin-details h4');
            if (adminName) adminName.textContent = `Admin ${this.currentUser.phone.slice(-4)}`;
        }
    }
    
    logEvent(eventType, data) {
        // In a real app, this would send to a logging service
        console.log(`[AUTH EVENT] ${eventType}:`, data);
        
        // Store locally for demo
        const logs = JSON.parse(localStorage.getItem('kumbh_logs') || '[]');
        logs.push({
            timestamp: new Date().toISOString(),
            event: eventType,
            data: data
        });
        localStorage.setItem('kumbh_logs', JSON.stringify(logs.slice(-100))); // Keep last 100 logs
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    isAuthenticated() {
        return !!this.currentUser;
    }
    
    isUserAdmin() {
        return this.isAdmin;
    }
    
    updateUserProfile(updates) {
        if (!this.currentUser) return false;
        
        this.currentUser = { ...this.currentUser, ...updates };
        localStorage.setItem('kumbh_user', JSON.stringify(this.currentUser));
        
        // Update dashboard if needed
        if (updates.name || updates.phone) {
            this.initializeUserDashboard();
        }
        
        return true;
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Export for use in other scripts
window.authManager = authManager;