// Grievance management system
class GrievanceManager {
    constructor() {
        this.grievances = [];
        this.nextId = 1000;
        this.init();
    }
    
    init() {
        this.loadGrievances();
        this.setupEventListeners();
    }
    
    loadGrievances() {
        // Load from localStorage
        const saved = localStorage.getItem('kumbh_grievances');
        if (saved) {
            this.grievances = JSON.parse(saved);
            this.nextId = Math.max(...this.grievances.map(g => g.id), 1000) + 1;
        }
    }
    
    saveGrievances() {
        localStorage.setItem('kumbh_grievances', JSON.stringify(this.grievances));
    }
    
    setupEventListeners() {
        // Grievance submission
        const submitBtn = document.getElementById('submitGrievanceBtn');
        if (submitBtn) {
            submitBtn.addEventListener('click', this.handleSubmit.bind(this));
        }
        
        // Language detection
        const textArea = document.getElementById('grievanceText');
        if (textArea) {
            textArea.addEventListener('input', this.detectLanguage.bind(this));
        }
    }
    
    detectLanguage(event) {
        const text = event.target.value;
        if (!text.trim()) return;
        
        const langDisplay = document.querySelector('.lang-detected');
        if (!langDisplay) return;
        
        // Simple language detection based on common words
        const hindiWords = ['है', 'में', 'को', 'की', 'से'];
        const marathiWords = ['आहे', 'मध्ये', 'ला', 'ची', 'पासून'];
        
        const hasHindi = hindiWords.some(word => text.includes(word));
        const hasMarathi = marathiWords.some(word => text.includes(word));
        
        if (hasHindi) {
            langDisplay.textContent = 'Hindi';
        } else if (hasMarathi) {
            langDisplay.textContent = 'Marathi';
        } else {
            langDisplay.textContent = 'English';
        }
    }
    
    handleSubmit() {
        const text = document.getElementById('grievanceText').value.trim();
        const category = document.getElementById('grievanceCategory').value;
        const location = document.getElementById('userLocation').textContent;
        const mode = document.querySelector('.mode-btn.active').dataset.mode;
        
        if (!text) {
            this.showError('Please describe your grievance');
            return;
        }
        
        if (!category) {
            this.showError('Please select a category');
            return;
        }
        
        // Create grievance object
        const grievance = {
            id: this.generateGrievanceId(),
            text,
            category,
            location,
            mode,
            timestamp: new Date().toISOString(),
            status: 'submitted',
            language: document.querySelector('.lang-detected').textContent,
            userId: authManager.getCurrentUser()?.phone || 'anonymous'
        };
        
        // Process with AI
        const aiResult = this.processWithAI(grievance);
        
        // Add AI results to grievance
        Object.assign(grievance, aiResult);
        
        // Save grievance
        this.grievances.unshift(grievance);
        this.saveGrievances();
        
        // Log event
        this.logGrievance(grievance);
        
        // Close modal and show processing
        document.getElementById('grievanceModal').classList.remove('active');
        this.showProcessing(grievance);
    }
    
    generateGrievanceId() {
        const id = `KUMBH-2024-${this.nextId.toString().padStart(5, '0')}`;
        this.nextId++;
        return id;
    }
    
    processWithAI(grievance) {
        // Simulate AI processing
        const text = grievance.text.toLowerCase();
        
        // Determine department
        let department = 'General Assistance';
        let priority = 'Medium';
        let eta = '4-6 hours';
        let confidence = 0.85;
        
        if (text.includes('medical') || text.includes('doctor') || text.includes('hospital')) {
            department = 'Medical Department';
            if (text.includes('emergency') || text.includes('urgent')) {
                priority = 'High';
                eta = '1-2 hours';
            }
        } else if (text.includes('police') || text.includes('security') || text.includes('theft')) {
            department = 'Police Department';
            if (text.includes('emergency') || text.includes('crime')) {
                priority = 'High';
                eta = '1-2 hours';
            }
        } else if (text.includes('clean') || text.includes('toilet') || text.includes('sanitation')) {
            department = 'Sanitation Department';
            priority = 'Medium';
            eta = '2-4 hours';
        } else if (text.includes('crowd') || text.includes('traffic') || text.includes('lost')) {
            department = 'Crowd Management';
            priority = text.includes('lost child') ? 'High' : 'Medium';
            eta = text.includes('lost child') ? '1-2 hours' : '3-5 hours';
        }
        
        // Check for fake content
        const fakePatterns = ['free money', 'immediate', 'urgent help needed now', 'government scheme'];
        const isFake = fakePatterns.some(pattern => text.includes(pattern));
        
        return {
            department,
            priority,
            eta,
            confidence,
            isFake,
            aiProcessed: true
        };
    }
    
    showProcessing(grievance) {
        const modal = document.getElementById('aiProcessingModal');
        modal.classList.add('active');
        
        // Animate processing steps
        this.animateProcessingSteps(() => {
            this.showResults(grievance);
        });
    }
    
    animateProcessingSteps(callback) {
        const steps = document.querySelectorAll('.flow-step');
        const progresses = document.querySelectorAll('.step-progress');
        
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.classList.add('active');
                progresses[index].style.width = '100%';
                
                if (index === steps.length - 1) {
                    setTimeout(callback, 500);
                }
            }, index * 800);
        });
    }
    
    showResults(grievance) {
        // Update results display
        document.getElementById('resultId').textContent = grievance.id;
        document.getElementById('resultDept').textContent = grievance.department;
        document.getElementById('resultPriority').textContent = grievance.priority;
        document.getElementById('resultETA').textContent = grievance.eta;
        
        // Set priority badge color
        const priorityBadge = document.getElementById('resultPriority');
        priorityBadge.className = 'value priority-badge';
        priorityBadge.classList.add(grievance.priority.toLowerCase());
        
        // Show fake content detection
        const fakeContentEl = document.querySelector('.result-item:nth-child(5) .value');
        if (grievance.isFake) {
            fakeContentEl.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Warning - Possible fake content detected';
            fakeContentEl.style.color = '#e53e3e';
        } else {
            fakeContentEl.innerHTML = '<i class="fas fa-shield-alt"></i> Verified - No fake content detected';
            fakeContentEl.style.color = '#38a169';
        }
        
        // Show results section
        document.querySelector('.processing-result').style.display = 'block';
        
        // Setup track button
        const trackBtn = document.getElementById('trackGrievanceBtn');
        trackBtn.onclick = () => {
            modal.classList.remove('active');
            this.addToDashboard(grievance);
        };
    }
    
    addToDashboard(grievance) {
        // Add to grievance list
        const grievanceList = document.getElementById('grievanceList');
        
        const item = document.createElement('div');
        item.className = 'grievance-item';
        item.innerHTML = `
            <div class="grievance-info">
                <h4>${grievance.text.substring(0, 50)}${grievance.text.length > 50 ? '...' : ''}</h4>
                <p>ID: ${grievance.id} • ${new Date(grievance.timestamp).toLocaleTimeString()}</p>
            </div>
            <div class="grievance-status">
                <span class="status-badge status-${grievance.status}">${grievance.status.toUpperCase()}</span>
                <small>${grievance.department} • ${grievance.priority} priority</small>
            </div>
        `;
        
        // Add to top of list
        if (grievanceList.firstChild) {
            grievanceList.insertBefore(item, grievanceList.firstChild);
        } else {
            grievanceList.appendChild(item);
        }
        
        // Update admin dashboard if open
        if (document.getElementById('adminDashboard').classList.contains('active')) {
            this.updateAdminDashboard();
        }
        
        // Show confirmation
        this.showNotification('Grievance submitted successfully!', 'success');
    }
    
    updateAdminDashboard() {
        // Update KPI counts
        const totalElement = document.getElementById('totalGrievances');
        const activeElement = document.getElementById('activeCases');
        
        if (totalElement) {
            const current = parseInt(totalElement.textContent.replace(/,/g, ''));
            totalElement.textContent = (current + 1).toLocaleString();
        }
        
        if (activeElement) {
            const current = parseInt(activeElement.textContent.replace(/,/g, ''));
            activeElement.textContent = (current + 1).toLocaleString();
        }
    }
    
    getGrievances(filter = {}) {
        let filtered = [...this.grievances];
        
        if (filter.status) {
            filtered = filtered.filter(g => g.status === filter.status);
        }
        
        if (filter.department) {
            filtered = filtered.filter(g => g.department === filter.department);
        }
        
        if (filter.userId) {
            filtered = filtered.filter(g => g.userId === filter.userId);
        }
        
        return filtered;
    }
    
    updateGrievanceStatus(id, status) {
        const grievance = this.grievances.find(g => g.id === id);
        if (grievance) {
            grievance.status = status;
            grievance.updatedAt = new Date().toISOString();
            this.saveGrievances();
            
            // Log update
            this.logGrievanceUpdate(id, status);
            
            return true;
        }
        return false;
    }
    
    reassignGrievance(id, newDepartment) {
        const grievance = this.grievances.find(g => g.id === id);
        if (grievance) {
            const oldDepartment = grievance.department;
            grievance.department = newDepartment;
            grievance.reassigned = true;
            grievance.reassignedAt = new Date().toISOString();
            this.saveGrievances();
            
            // Log reassignment
            this.logReassignment(id, oldDepartment, newDepartment);
            
            return true;
        }
        return false;
    }
    
    logGrievance(grievance) {
        const logs = JSON.parse(localStorage.getItem('kumbh_grievance_logs') || '[]');
        logs.push({
            type: 'submission',
            timestamp: new Date().toISOString(),
            grievanceId: grievance.id,
            userId: grievance.userId,
            department: grievance.department,
            priority: grievance.priority
        });
        localStorage.setItem('kumbh_grievance_logs', JSON.stringify(logs.slice(-1000)));
    }
    
    logGrievanceUpdate(id, status) {
        const logs = JSON.parse(localStorage.getItem('kumbh_grievance_logs') || '[]');
        logs.push({
            type: 'status_update',
            timestamp: new Date().toISOString(),
            grievanceId: id,
            newStatus: status
        });
        localStorage.setItem('kumbh_grievance_logs', JSON.stringify(logs.slice(-1000)));
    }
    
    logReassignment(id, oldDept, newDept) {
        const logs = JSON.parse(localStorage.getItem('kumbh_grievance_logs') || '[]');
        logs.push({
            type: 'reassignment',
            timestamp: new Date().toISOString(),
            grievanceId: id,
            oldDepartment: oldDept,
            newDepartment: newDept
        });
        localStorage.setItem('kumbh_grievance_logs', JSON.stringify(logs.slice(-1000)));
    }
    
    showError(message) {
        alert(message);
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button
        notification.querySelector('.notification-close').onclick = () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        };
    }
}

// Initialize grievance manager
const grievanceManager = new GrievanceManager();

// Export for use in other scripts
window.grievanceManager = grievanceManager;