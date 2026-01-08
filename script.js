// Main application script
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

function initializeApp() {
    // Show splash screen for 3 seconds
    setTimeout(() => {
        document.getElementById('splashScreen').classList.remove('active');
        document.getElementById('splashScreen').classList.add('hidden');
        
        // Show authentication screen
        setTimeout(() => {
            document.getElementById('authScreen').classList.add('active');
            initializeAuthScreen();
        }, 500);
    }, 3000);
    
    // Initialize modals
    initializeModals();
    
    // Initialize dashboard interactions
    initializeDashboard();
    
    // Initialize admin dashboard
    initializeAdminDashboard();
    
    // Initialize map
    initializeMap();
    
    // Initialize sample data
    initializeSampleData();
}

function initializeAuthScreen() {
    const roleOptions = document.querySelectorAll('.role-option');
    const loginTitle = document.getElementById('loginTitle');
    const loginBtn = document.getElementById('loginBtn');
    const languageButtons = document.querySelectorAll('.lang-btn');
    
    // Language selection
    languageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            languageButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateLanguage(this.dataset.lang);
        });
    });
    
    // Role selection
    roleOptions.forEach(option => {
        option.addEventListener('click', function() {
            roleOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const role = this.dataset.role;
            if (role === 'admin') {
                loginTitle.textContent = 'Admin Login';
                document.querySelector('.accessibility-note').style.display = 'none';
            } else {
                loginTitle.textContent = 'Pilgrim Login';
                document.querySelector('.accessibility-note').style.display = 'block';
            }
        });
    });
    
    // Default select pilgrim role
    document.querySelector('.role-option[data-role="pilgrim"]').classList.add('selected');
    
    // Login button
    loginBtn.addEventListener('click', function() {
        const phone = document.getElementById('phone').value;
        const selectedRole = document.querySelector('.role-option.selected').dataset.role;
        
        if (!phone || phone.length !== 10) {
            alert('Please enter a valid 10-digit phone number');
            return;
        }
        
        // Hide auth screen
        document.getElementById('authScreen').classList.remove('active');
        
        // Show appropriate dashboard
        if (selectedRole === 'admin') {
            document.getElementById('adminDashboard').classList.add('active');
        } else {
            document.getElementById('userDashboard').classList.add('active');
        }
    });
}

function updateLanguage(lang) {
    // Update all text elements based on selected language
    const elements = document.querySelectorAll('[data-lang]');
    
    // This is a simplified version - in production, you would use i18n
    const translations = {
        en: {
            'welcome': 'Welcome',
            'login': 'Login',
            'submit': 'Submit'
        },
        hi: {
            'welcome': 'स्वागत है',
            'login': 'लॉग इन करें',
            'submit': 'जमा करें'
        },
        mr: {
            'welcome': 'स्वागत आहे',
            'login': 'लॉग इन करा',
            'submit': 'सबमिट करा'
        }
    };
    
    elements.forEach(el => {
        const key = el.dataset.langKey;
        if (key && translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

function initializeModals() {
    // Close modal when clicking X
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // Cancel buttons
    document.querySelectorAll('.btn-cancel').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });
}

function initializeDashboard() {
    // Dashboard card click handlers
    document.getElementById('grievanceCard').addEventListener('click', function() {
        showGrievanceModal();
    });
    
    document.getElementById('sosCard').addEventListener('click', function() {
        showSOSModal();
    });
    
    document.getElementById('navigationCard').addEventListener('click', function() {
        showMapModal();
    });
    
    document.getElementById('infoCard').addEventListener('click', function() {
        showInfoModal();
    });
    
    document.getElementById('trackingCard').addEventListener('click', function() {
        loadGrievanceList();
        // Show the first grievance in the list
        const firstGrievance = document.querySelector('.grievance-item');
        if (firstGrievance) {
            firstGrievance.scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    document.getElementById('aiChatCard').addEventListener('click', function() {
        alert('AI Chatbot feature would open here. This is a demo.');
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            document.getElementById('userDashboard').classList.remove('active');
            document.getElementById('authScreen').classList.add('active');
        }
    });
    
    // Initialize grievance list
    loadGrievanceList();
}

function showGrievanceModal() {
    const modal = document.getElementById('grievanceModal');
    modal.classList.add('active');
    
    // Initialize modal interactions
    initializeGrievanceModal();
}

function initializeGrievanceModal() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    const textArea = document.getElementById('grievanceText');
    const charCount = document.querySelector('.char-count');
    const submitBtn = document.getElementById('submitGrievanceBtn');
    const refreshLocationBtn = document.querySelector('.btn-refresh-location');
    
    // Mode selection
    modeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            modeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const mode = this.dataset.mode;
            if (mode === 'voice') {
                alert('Voice recording would start here. This is a demo.');
            } else if (mode === 'video') {
                alert('Video recording would start here. This is a demo.');
            }
        });
    });
    
    // Character count
    textArea.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = `${count}/500 characters`;
        
        // Simulate AI analysis after 2 seconds of typing
        clearTimeout(this.aiTimeout);
        this.aiTimeout = setTimeout(() => {
            simulateAIAnalysis(this.value);
        }, 2000);
    });
    
    // Location refresh
    refreshLocationBtn.addEventListener('click', function() {
        const locationDisplay = document.getElementById('userLocation');
        locationDisplay.textContent = 'Fetching location...';
        
        // Simulate location fetch
        setTimeout(() => {
            const locations = [
                'Sangam Ghat, Sector 12',
                'Main Entrance Gate 3',
                'Medical Camp Area, Zone B',
                'Food Court, Sector 8'
            ];
            const randomLocation = locations[Math.floor(Math.random() * locations.length)];
            locationDisplay.textContent = randomLocation;
        }, 1000);
    });
    
    // Initialize location
    refreshLocationBtn.click();
    
    // Submit grievance
    submitBtn.addEventListener('click', function() {
        const text = textArea.value.trim();
        const category = document.getElementById('grievanceCategory').value;
        
        if (!text) {
            alert('Please describe your grievance');
            return;
        }
        
        if (!category) {
            alert('Please select a category');
            return;
        }
        
        // Close current modal
        document.getElementById('grievanceModal').classList.remove('active');
        
        // Show AI processing modal
        showAIProcessingModal(text, category);
    });
    
    // Category change
    document.getElementById('grievanceCategory').addEventListener('change', function() {
        simulateAIAnalysis(textArea.value, this.value);
    });
}

function simulateAIAnalysis(text, category) {
    if (!text) return;
    
    const aiSuggestion = document.getElementById('aiSuggestionText');
    const suggestedDept = document.getElementById('suggestedDept');
    const priorityLevel = document.getElementById('priorityLevel');
    const resolutionTime = document.getElementById('resolutionTime');
    
    // Simulate AI analysis
    let dept = 'Medical Department';
    let priority = 'Medium';
    let time = '4-6 hours';
    
    if (text.toLowerCase().includes('emergency') || text.toLowerCase().includes('urgent')) {
        priority = 'High';
        time = '1-2 hours';
    }
    
    if (text.toLowerCase().includes('police') || text.toLowerCase().includes('security')) {
        dept = 'Police Department';
    } else if (text.toLowerCase().includes('clean') || text.toLowerCase().includes('toilet')) {
        dept = 'Sanitation Department';
    } else if (text.toLowerCase().includes('crowd') || text.toLowerCase().includes('traffic')) {
        dept = 'Crowd Management';
    }
    
    if (category === 'medical') {
        dept = 'Medical Department';
        priority = 'High';
        time = '1-2 hours';
    } else if (category === 'police') {
        dept = 'Police Department';
    }
    
    // Update UI
    aiSuggestion.textContent = 'AI has analyzed your grievance and suggests the following:';
    suggestedDept.textContent = dept;
    priorityLevel.textContent = priority;
    resolutionTime.textContent = time;
    
    // Add color to priority
    const priorityElement = document.getElementById('priorityLevel');
    priorityElement.className = 'value';
    if (priority === 'High') {
        priorityElement.classList.add('high');
    } else if (priority === 'Medium') {
        priorityElement.classList.add('medium');
    } else {
        priorityElement.classList.add('low');
    }
}

function showAIProcessingModal(text, category) {
    const modal = document.getElementById('aiProcessingModal');
    modal.classList.add('active');
    
    // Get AI suggestions
    const suggestedDept = document.getElementById('suggestedDept').textContent;
    const priorityLevel = document.getElementById('priorityLevel').textContent;
    const resolutionTime = document.getElementById('resolutionTime').textContent;
    
    // Simulate AI processing steps
    const steps = document.querySelectorAll('.flow-step');
    const stepProgresses = document.querySelectorAll('.step-progress');
    
    steps.forEach((step, index) => {
        setTimeout(() => {
            step.classList.add('active');
            stepProgresses[index].style.width = '100%';
            
            if (index === steps.length - 1) {
                // Show results after all steps
                setTimeout(() => {
                    document.querySelector('.processing-result').style.display = 'block';
                    
                    // Update results
                    document.getElementById('resultDept').textContent = suggestedDept;
                    document.getElementById('resultPriority').textContent = priorityLevel;
                    document.getElementById('resultETA').textContent = resolutionTime;
                    
                    // Add color to priority badge
                    const priorityBadge = document.getElementById('resultPriority');
                    priorityBadge.className = 'value priority-badge';
                    if (priorityLevel === 'High') {
                        priorityBadge.classList.add('high');
                    } else if (priorityLevel === 'Medium') {
                        priorityBadge.classList.add('medium');
                    } else {
                        priorityBadge.classList.add('low');
                    }
                    
                    // Generate random grievance ID
                    const randomId = 'KUMBH-2024-' + Math.floor(10000 + Math.random() * 90000);
                    document.getElementById('resultId').textContent = randomId;
                }, 500);
            }
        }, index * 1000);
    });
    
    // Track grievance button
    document.getElementById('trackGrievanceBtn').addEventListener('click', function() {
        modal.classList.remove('active');
        
        // Add to grievance list
        addGrievanceToList({
            id: document.getElementById('resultId').textContent,
            title: text.substring(0, 50) + (text.length > 50 ? '...' : ''),
            department: suggestedDept,
            priority: priorityLevel,
            time: resolutionTime,
            status: 'submitted',
            timestamp: new Date().toLocaleTimeString()
        });
    });
}

function showSOSModal() {
    const modal = document.getElementById('sosModal');
    modal.classList.add('active');
    
    // Start emergency timer
    let timeLeft = 300; // 5 minutes in seconds
    const timerElement = document.getElementById('helpTimer');
    const emergencyTime = document.getElementById('emergencyTime');
    
    emergencyTime.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    const timer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            timerElement.textContent = '00:00';
            document.querySelector('.emergency-warning p').textContent = 'Help has arrived at your location!';
        }
    }, 1000);
    
    // Cancel SOS button
    document.getElementById('cancelSOSBtn').addEventListener('click', function() {
        clearInterval(timer);
        modal.classList.remove('active');
    });
    
    // Call authority button
    document.querySelector('.btn-call-authority').addEventListener('click', function() {
        alert('Calling Control Room: +91 1122334455');
    });
}

function showMapModal() {
    const modal = document.getElementById('mapModal');
    modal.classList.add('active');
    
    // Map control buttons
    document.getElementById('findNearestMedical').addEventListener('click', function() {
        alert('Finding nearest medical facility...');
    });
    
    document.getElementById('findNearestToilet').addEventListener('click', function() {
        alert('Finding nearest toilet...');
    });
    
    document.getElementById('findNearestHelp').addEventListener('click', function() {
        alert('Finding nearest help desk...');
    });
    
    document.getElementById('toggleARMode').addEventListener('click', function() {
        alert('AR mode would activate here. This is a demo.');
    });
}

function showInfoModal() {
    const modal = document.getElementById('infoModal');
    modal.classList.add('active');
}

function loadGrievanceList() {
    const grievanceList = document.getElementById('grievanceList');
    
    // Sample grievances
    const grievances = [
        {
            id: 'KUMBH-2024-00123',
            title: 'Medical assistance needed at Sangam Ghat',
            department: 'Medical',
            priority: 'High',
            time: '2 hours',
            status: 'in-progress',
            timestamp: '10:30 AM'
        },
        {
            id: 'KUMBH-2024-00234',
            title: 'Sanitation issue near food court',
            department: 'Sanitation',
            priority: 'Medium',
            time: '4 hours',
            status: 'assigned',
            timestamp: '09:15 AM'
        },
        {
            id: 'KUMBH-2024-00345',
            title: 'Lost belongings at entrance gate',
            department: 'Police',
            priority: 'Low',
            time: '6 hours',
            status: 'submitted',
            timestamp: '08:45 AM'
        }
    ];
    
    grievanceList.innerHTML = '';
    
    grievances.forEach(grievance => {
        const item = document.createElement('div');
        item.className = 'grievance-item';
        item.innerHTML = `
            <div class="grievance-info">
                <h4>${grievance.title}</h4>
                <p>ID: ${grievance.id} | ${grievance.timestamp}</p>
            </div>
            <div class="grievance-status">
                <span class="status-badge status-${grievance.status}">${grievance.status.replace('-', ' ').toUpperCase()}</span>
                <small>${grievance.department} • ${grievance.priority} priority</small>
            </div>
        `;
        
        grievanceList.appendChild(item);
    });
}

function addGrievanceToList(grievance) {
    const grievanceList = document.getElementById('grievanceList');
    
    const item = document.createElement('div');
    item.className = 'grievance-item';
    item.innerHTML = `
        <div class="grievance-info">
            <h4>${grievance.title}</h4>
            <p>ID: ${grievance.id} | ${grievance.timestamp}</p>
        </div>
        <div class="grievance-status">
            <span class="status-badge status-${grievance.status}">${grievance.status.toUpperCase()}</span>
            <small>${grievance.department} • ${grievance.priority} priority</small>
        </div>
    `;
    
    // Add to top of list
    grievanceList.insertBefore(item, grievanceList.firstChild);
}

function initializeAdminDashboard() {
    // Admin logout
    document.getElementById('adminLogoutBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            document.getElementById('adminDashboard').classList.remove('active');
            document.getElementById('authScreen').classList.add('active');
        }
    });
    
    // Department tabs
    document.querySelectorAll('.dept-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.dept-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            loadDepartmentPanel(this.dataset.dept);
        });
    });
    
    // Reassign button
    document.querySelector('.btn-reassign').addEventListener('click', function() {
        const grievanceId = document.getElementById('reassignGrievance').value;
        const newDept = document.getElementById('reassignDept').value;
        
        if (!grievanceId || !newDept) {
            alert('Please select both grievance and department');
            return;
        }
        
        alert(`Grievance ${grievanceId} reassigned to ${newDept} department`);
    });
    
    // Admin action buttons
    document.querySelectorAll('.btn-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.querySelector('i').className;
            
            if (action.includes('download')) {
                alert('Exporting reports...');
            } else if (action.includes('map')) {
                alert('Opening heatmap view...');
            } else if (action.includes('cog')) {
                alert('Opening system settings...');
            }
        });
    });
    
    // Initialize department panels
    loadDepartmentPanel('all');
    
    // Update last update time
    updateLastUpdateTime();
    
    // Simulate real-time updates
    setInterval(() => {
        updateAdminKPIs();
        updateLastUpdateTime();
    }, 10000);
}

function loadDepartmentPanel(dept) {
    const panelsContainer = document.querySelector('.dept-panels');
    
    const departments = [
        {
            id: 'police',
            name: 'Police Department',
            icon: 'fas fa-shield-alt',
            newCases: 12,
            inProgress: 8,
            delayed: 2
        },
        {
            id: 'medical',
            name: 'Medical Department',
            icon: 'fas fa-clinic-medical',
            newCases: 23,
            inProgress: 15,
            delayed: 3
        },
        {
            id: 'sanitation',
            name: 'Sanitation Department',
            icon: 'fas fa-broom',
            newCases: 18,
            inProgress: 12,
            delayed: 4
        },
        {
            id: 'crowd',
            name: 'Crowd Management',
            icon: 'fas fa-users',
            newCases: 9,
            inProgress: 6,
            delayed: 1
        }
    ];
    
    let panelsHTML = '';
    
    if (dept === 'all') {
        departments.forEach(dept => {
            panelsHTML += createDeptPanelHTML(dept);
        });
    } else {
        const deptData = departments.find(d => d.id === dept);
        if (deptData) {
            panelsHTML = createDeptPanelHTML(deptData);
        }
    }
    
    panelsContainer.innerHTML = panelsHTML;
    
    // Add click handlers to delayed cases
    document.querySelectorAll('.delayed-case').forEach(caseEl => {
        caseEl.addEventListener('click', function() {
            const caseId = this.dataset.caseId;
            alert(`Opening case ${caseId} for review`);
        });
    });
}

function createDeptPanelHTML(dept) {
    return `
        <div class="dept-panel">
            <h4><i class="${dept.icon}"></i> ${dept.name}</h4>
            <div class="dept-stats">
                <div class="stat-item">
                    <span>New Cases:</span>
                    <span class="stat-count">${dept.newCases}</span>
                </div>
                <div class="stat-item">
                    <span>In Progress:</span>
                    <span class="stat-count">${dept.inProgress}</span>
                </div>
                <div class="stat-item delayed">
                    <span>Delayed:</span>
                    <span class="stat-count">${dept.delayed}</span>
                </div>
            </div>
            ${dept.delayed > 0 ? `
                <div class="delayed-cases">
                    <p>Delayed cases need attention:</p>
                    ${Array.from({length: dept.delayed}, (_, i) => `
                        <div class="delayed-case" data-case-id="KUMBH-2024-00${500 + i}">
                            Case KUMBH-2024-00${500 + i} - Needs review
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `;
}

function updateAdminKPIs() {
    // Simulate updating KPI values
    const kpis = ['totalGrievances', 'activeCases', 'emergencyCases', 'avgResolutionTime'];
    
    kpis.forEach(kpiId => {
        const element = document.getElementById(kpiId);
        const currentValue = parseInt(element.textContent.replace(/[^0-9]/g, ''));
        const change = Math.floor(Math.random() * 10) - 3; // Random change between -3 and +6
        
        if (kpiId === 'avgResolutionTime') {
            // For resolution time, we want it to generally decrease
            const newValue = Math.max(1.5, currentValue + (Math.random() - 0.7));
            element.textContent = newValue.toFixed(1) + 'h';
        } else {
            const newValue = Math.max(0, currentValue + change);
            element.textContent = newValue.toLocaleString();
        }
    });
    
    // Update chart data
    updateCharts();
}

function updateCharts() {
    // Simulate updating chart data
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach(bar => {
        const currentValue = parseInt(bar.dataset.value);
        const change = Math.floor(Math.random() * 10) - 4;
        const newValue = Math.max(5, Math.min(50, currentValue + change));
        
        bar.dataset.value = newValue;
        bar.style.height = (newValue * 2) + '%';
        bar.querySelector('.bar-value').textContent = newValue + '%';
    });
}

function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
    document.getElementById('lastUpdateTime').textContent = timeString;
}

function initializeMap() {
    // Initialize Leaflet map
    const map = L.map('map').setView([25.431, 81.878], 15);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add markers for key locations
    const locations = [
        {
            name: 'Sangam Ghat',
            coords: [25.431, 81.878],
            icon: 'water'
        },
        {
            name: 'Medical Camp A',
            coords: [25.430, 81.877],
            icon: 'medical'
        },
        {
            name: 'Help Desk 1',
            coords: [25.432, 81.879],
            icon: 'help'
        },
        {
            name: 'Toilet Complex',
            coords: [25.429, 81.876],
            icon: 'toilet'
        },
        {
            name: 'Police Booth',
            coords: [25.433, 81.880],
            icon: 'police'
        }
    ];
    
    locations.forEach(loc => {
        let iconHtml = '';
        switch(loc.icon) {
            case 'water':
                iconHtml = '<i class="fas fa-water" style="color: #2d9cdb;"></i>';
                break;
            case 'medical':
                iconHtml = '<i class="fas fa-clinic-medical" style="color: #e53e3e;"></i>';
                break;
            case 'help':
                iconHtml = '<i class="fas fa-hands-helping" style="color: #38a169;"></i>';
                break;
            case 'toilet':
                iconHtml = '<i class="fas fa-restroom" style="color: #d69e2e;"></i>';
                break;
            case 'police':
                iconHtml = '<i class="fas fa-shield-alt" style="color: #1a365d;"></i>';
                break;
        }
        
        L.marker(loc.coords)
            .addTo(map)
            .bindPopup(`
                <strong>${loc.name}</strong><br>
                ${iconHtml} Click for details
            `);
    });
    
    // Add user location marker
    L.marker([25.4315, 81.8785])
        .addTo(map)
        .bindPopup('<strong>You are here</strong><br><i class="fas fa-user" style="color: #9b51e0;"></i>')
        .openPopup();
}

function initializeSampleData() {
    // Initialize with some sample data
    setTimeout(() => {
        if (document.getElementById('userDashboard').classList.contains('active')) {
            loadGrievanceList();
        }
    }, 1000);
}

// Export functions for other scripts
window.showArchitecture = function() {
    const modal = document.getElementById('architectureModal');
    modal.classList.add('active');
};

window.showSystemStatus = function() {
    alert('All systems operational. Last checked: ' + new Date().toLocaleTimeString());
};