// Admin dashboard functionality
class AdminManager {
    constructor() {
        this.departments = [
            { id: 'police', name: 'Police Department', color: '#1a365d' },
            { id: 'medical', name: 'Medical Department', color: '#e53e3e' },
            { id: 'sanitation', name: 'Sanitation Department', color: '#38a169' },
            { id: 'crowd', name: 'Crowd Management', color: '#d69e2e' },
            { id: 'general', name: 'General Assistance', color: '#9b51e0' }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadDashboardData();
        this.startRealTimeUpdates();
    }
    
    setupEventListeners() {
        // Department tabs
        document.querySelectorAll('.dept-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const dept = e.target.dataset.dept;
                this.loadDepartmentPanel(dept);
            });
        });
        
        // Reassign button
        document.querySelector('.btn-reassign').addEventListener('click', () => {
            this.handleReassignment();
        });
        
        // Export buttons
        document.querySelectorAll('.btn-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.closest('.btn-action').querySelector('i').className;
                this.handleAdminAction(action);
            });
        });
        
        // System status updates
        setInterval(() => this.updateSystemStatus(), 30000);
    }
    
    loadDashboardData() {
        // Load grievance data
        const grievances = grievanceManager.getGrievances();
        
        // Update KPIs
        this.updateKPIs(grievances);
        
        // Update charts
        this.updateCharts(grievances);
        
        // Load department panels
        this.loadDepartmentPanel('all');
        
        // Update last update time
        this.updateLastUpdateTime();
    }
    
    updateKPIs(grievances) {
        // Calculate metrics
        const total = grievances.length;
        const active = grievances.filter(g => g.status !== 'resolved').length;
        const emergency = grievances.filter(g => g.priority === 'High').length;
        
        // Calculate average resolution time (simulated)
        const resolvedGrievances = grievances.filter(g => g.status === 'resolved');
        const avgTime = resolvedGrievances.length > 0 ? 
            resolvedGrievances.reduce((sum, g) => sum + this.parseETAToHours(g.eta), 0) / resolvedGrievances.length :
            3.2;
        
        // Update DOM
        document.getElementById('totalGrievances').textContent = total.toLocaleString();
        document.getElementById('activeCases').textContent = active.toLocaleString();
        document.getElementById('emergencyCases').textContent = emergency.toLocaleString();
        document.getElementById('avgResolutionTime').textContent = avgTime.toFixed(1) + 'h';
        
        // Update trends
        this.updateKPITrends();
    }
    
    parseETAToHours(eta) {
        // Parse ETA string like "2-4 hours" to average hours
        const match = eta.match(/(\d+)-(\d+)/);
        if (match) {
            return (parseInt(match[1]) + parseInt(match[2])) / 2;
        }
        return 4; // Default
    }
    
    updateKPITrends() {
        const trends = document.querySelectorAll('.kpi-trend');
        trends.forEach(trend => {
            const isUp = Math.random() > 0.5;
            const change = Math.floor(Math.random() * 15) + 1;
            
            trend.textContent = isUp ? `+${change}% today` : `-${change}% today`;
            trend.className = `kpi-trend ${isUp ? 'up' : 'down'}`;
        });
    }
    
    updateCharts(grievances) {
        // Update department chart
        this.updateDepartmentChart(grievances);
        
        // Update trend chart
        this.updateTrendChart();
    }
    
    updateDepartmentChart(grievances) {
        // Calculate department distribution
        const deptCounts = {};
        this.departments.forEach(dept => {
            deptCounts[dept.id] = grievances.filter(g => 
                g.department.includes(dept.name.split(' ')[0])
            ).length;
        });
        
        // Calculate percentages
        const total = grievances.length || 1;
        const percentages = {};
        Object.keys(deptCounts).forEach(dept => {
            percentages[dept] = Math.round((deptCounts[dept] / total) * 100);
        });
        
        // Update chart bars
        const bars = document.querySelectorAll('.chart-bar');
        bars.forEach(bar => {
            const dept = bar.dataset.dept?.toLowerCase();
            if (dept && percentages[dept] !== undefined) {
                const percentage = percentages[dept];
                bar.dataset.value = percentage;
                bar.style.height = (percentage * 2) + '%';
                bar.querySelector('.bar-value').textContent = percentage + '%';
                
                // Update bar color based on department
                const deptData = this.departments.find(d => d.id === dept);
                if (deptData) {
                    bar.style.background = `linear-gradient(to top, ${deptData.color}, ${this.lightenColor(deptData.color, 30)})`;
                }
            }
        });
    }
    
    updateTrendChart() {
        // Generate hourly trend data
        const hours = Array.from({length: 12}, (_, i) => `${i + 6}:00`);
        const data = hours.map(() => Math.floor(Math.random() * 30) + 10);
        
        // Create trend line visualization
        const chart = document.getElementById('trendChart');
        chart.innerHTML = '';
        
        // Create SVG for line chart
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', '0 0 400 200');
        
        // Create line
        const points = data.map((value, index) => {
            const x = (index / (data.length - 1)) * 380 + 10;
            const y = 190 - (value * 5);
            return `${x},${y}`;
        }).join(' ');
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        line.setAttribute('points', points);
        line.setAttribute('fill', 'none');
        line.setAttribute('stroke', '#2d9cdb');
        line.setAttribute('stroke-width', '3');
        svg.appendChild(line);
        
        // Add points
        data.forEach((value, index) => {
            const x = (index / (data.length - 1)) * 380 + 10;
            const y = 190 - (value * 5);
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '4');
            circle.setAttribute('fill', '#2d9cdb');
            svg.appendChild(circle);
            
            // Add hour labels
            if (index % 3 === 0) {
                const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                text.setAttribute('x', x);
                text.setAttribute('y', '195');
                text.setAttribute('text-anchor', 'middle');
                text.setAttribute('font-size', '10');
                text.setAttribute('fill', '#4a5568');
                text.textContent = hours[index].split(':')[0];
                svg.appendChild(text);
            }
        });
        
        chart.appendChild(svg);
    }
    
    loadDepartmentPanel(deptId) {
        const panelContainer = document.querySelector('.dept-panels');
        const grievances = grievanceManager.getGrievances();
        
        let panelsHTML = '';
        
        if (deptId === 'all') {
            // Show all departments
            this.departments.forEach(dept => {
                panelsHTML += this.createDepartmentPanel(dept, grievances);
            });
        } else {
            // Show specific department
            const dept = this.departments.find(d => d.id === deptId);
            if (dept) {
                panelsHTML = this.createDepartmentPanel(dept, grievances);
            }
        }
        
        panelContainer.innerHTML = panelsHTML;
        
        // Add click handlers to delayed cases
        panelContainer.querySelectorAll('.delayed-case').forEach(caseEl => {
            caseEl.addEventListener('click', () => {
                const caseId = caseEl.dataset.caseId;
                this.handleDelayedCase(caseId);
            });
        });
    }
    
    createDepartmentPanel(dept, grievances) {
        // Filter grievances for this department
        const deptGrievances = grievances.filter(g => 
            g.department.includes(dept.name.split(' ')[0])
        );
        
        const newCases = deptGrievances.filter(g => g.status === 'submitted').length;
        const inProgress = deptGrievances.filter(g => g.status === 'in-progress').length;
        const delayed = deptGrievances.filter(g => 
            g.status === 'assigned' && 
            new Date() - new Date(g.timestamp) > 2 * 60 * 60 * 1000 // 2 hours
        ).length;
        
        // Get sample delayed cases
        const delayedCases = deptGrievances
            .filter(g => g.status === 'assigned')
            .slice(0, Math.min(delayed, 3));
        
        return `
            <div class="dept-panel" data-dept="${dept.id}">
                <h4 style="color: ${dept.color}">
                    <i class="fas fa-${this.getDeptIcon(dept.id)}"></i> ${dept.name}
                </h4>
                <div class="dept-stats">
                    <div class="stat-item">
                        <span>New Cases:</span>
                        <span class="stat-count">${newCases}</span>
                    </div>
                    <div class="stat-item">
                        <span>In Progress:</span>
                        <span class="stat-count">${inProgress}</span>
                    </div>
                    <div class="stat-item ${delayed > 0 ? 'delayed' : ''}">
                        <span>Delayed:</span>
                        <span class="stat-count">${delayed}</span>
                    </div>
                </div>
                ${delayed > 0 ? `
                    <div class="delayed-cases">
                        <p><i class="fas fa-exclamation-triangle"></i> ${delayed} case(s) need attention:</p>
                        ${delayedCases.map(caseObj => `
                            <div class="delayed-case" data-case-id="${caseObj.id}">
                                ${caseObj.id} - ${caseObj.text.substring(0, 30)}...
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    getDeptIcon(deptId) {
        const icons = {
            police: 'shield-alt',
            medical: 'clinic-medical',
            sanitation: 'broom',
            crowd: 'users',
            general: 'hands-helping'
        };
        return icons[deptId] || 'question-circle';
    }
    
    handleReassignment() {
        const grievanceId = document.getElementById('reassignGrievance').value;
        const newDept = document.getElementById('reassignDept').value;
        
        if (!grievanceId || !newDept) {
            this.showAlert('Please select both grievance and department', 'warning');
            return;
        }
        
        // Find department name
        const dept = this.departments.find(d => d.id === newDept);
        if (!dept) {
            this.showAlert('Invalid department selected', 'error');
            return;
        }
        
        // Reassign in grievance manager
        const success = grievanceManager.reassignGrievance(grievanceId, dept.name);
        
        if (success) {
            this.showAlert(`Grievance ${grievanceId} reassigned to ${dept.name}`, 'success');
            
            // Update dashboard
            this.loadDashboardData();
            
            // Reset form
            document.getElementById('reassignGrievance').value = '';
            document.getElementById('reassignDept').value = '';
        } else {
            this.showAlert(`Failed to reassign grievance ${grievanceId}`, 'error');
        }
    }
    
    handleDelayedCase(caseId) {
        // Open case details
        this.showCaseDetails(caseId);
    }
    
    showCaseDetails(caseId) {
        // Find the grievance
        const grievance = grievanceManager.getGrievances().find(g => g.id === caseId);
        if (!grievance) return;
        
        // Create modal for case details
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2><i class="fas fa-file-alt"></i> Case Details</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="case-details">
                        <div class="detail-item">
                            <strong>Case ID:</strong> ${grievance.id}
                        </div>
                        <div class="detail-item">
                            <strong>Submitted:</strong> ${new Date(grievance.timestamp).toLocaleString()}
                        </div>
                        <div class="detail-item">
                            <strong>Department:</strong> ${grievance.department}
                        </div>
                        <div class="detail-item">
                            <strong>Priority:</strong> 
                            <span class="priority-badge ${grievance.priority.toLowerCase()}">
                                ${grievance.priority}
                            </span>
                        </div>
                        <div class="detail-item">
                            <strong>Status:</strong> 
                            <span class="status-badge status-${grievance.status}">
                                ${grievance.status.toUpperCase()}
                            </span>
                        </div>
                        <div class="detail-item">
                            <strong>Location:</strong> ${grievance.location}
                        </div>
                        <div class="detail-item full-width">
                            <strong>Description:</strong>
                            <p>${grievance.text}</p>
                        </div>
                        <div class="detail-item">
                            <strong>AI Confidence:</strong> ${(grievance.confidence * 100).toFixed(1)}%
                        </div>
                    </div>
                    
                    <div class="case-actions">
                        <h4>Actions</h4>
                        <div class="action-buttons">
                            <button class="btn-action" data-action="escalate">
                                <i class="fas fa-level-up-alt"></i> Escalate
                            </button>
                            <button class="btn-action" data-action="contact">
                                <i class="fas fa-phone"></i> Contact Pilgrim
                            </button>
                            <button class="btn-action" data-action="resolve">
                                <i class="fas fa-check-circle"></i> Mark Resolved
                            </button>
                            <button class="btn-action" data-action="notes">
                                <i class="fas fa-edit"></i> Add Notes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Action buttons
        modal.querySelectorAll('.btn-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.closest('.btn-action').dataset.action;
                this.handleCaseAction(action, grievance.id);
            });
        });
    }
    
    handleCaseAction(action, caseId) {
        switch(action) {
            case 'escalate':
                grievanceManager.updateGrievanceStatus(caseId, 'in-progress');
                this.showAlert(`Case ${caseId} escalated`, 'success');
                break;
            case 'contact':
                const grievance = grievanceManager.getGrievances().find(g => g.id === caseId);
                if (grievance && grievance.userId) {
                    alert(`Calling pilgrim: +91 ${grievance.userId}`);
                }
                break;
            case 'resolve':
                grievanceManager.updateGrievanceStatus(caseId, 'resolved');
                this.showAlert(`Case ${caseId} marked as resolved`, 'success');
                break;
            case 'notes':
                const notes = prompt('Enter notes for this case:');
                if (notes) {
                    this.showAlert('Notes added successfully', 'success');
                }
                break;
        }
        
        // Refresh dashboard
        this.loadDashboardData();
    }
    
    handleAdminAction(actionClass) {
        if (actionClass.includes('download')) {
            this.exportReports();
        } else if (actionClass.includes('map')) {
            this.showHeatmap();
        } else if (actionClass.includes('cog')) {
            this.showSystemSettings();
        }
    }
    
    exportReports() {
        // Generate report data
        const grievances = grievanceManager.getGrievances();
        const report = {
            generatedAt: new Date().toISOString(),
            totalGrievances: grievances.length,
            byDepartment: {},
            byStatus: {},
            byPriority: {},
            recentCases: grievances.slice(0, 10)
        };
        
        // Calculate statistics
        this.departments.forEach(dept => {
            const count = grievances.filter(g => 
                g.department.includes(dept.name.split(' ')[0])
            ).length;
            report.byDepartment[dept.name] = count;
        });
        
        ['submitted', 'assigned', 'in-progress', 'resolved'].forEach(status => {
            report.byStatus[status] = grievances.filter(g => g.status === status).length;
        });
        
        ['High', 'Medium', 'Low'].forEach(priority => {
            report.byPriority[priority] = grievances.filter(g => g.priority === priority).length;
        });
        
        // Create download link
        const dataStr = JSON.stringify(report, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `kumbh-report-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        this.showAlert('Report exported successfully', 'success');
    }
    
    showHeatmap() {
        // Create heatmap modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <h2><i class="fas fa-map-marked-alt"></i> Grievance Heatmap</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="heatmap-container">
                        <div class="heatmap-grid">
                            ${Array.from({length: 6}, (_, row) => `
                                <div class="heatmap-row">
                                    ${Array.from({length: 8}, (_, col) => {
                                        const intensity = Math.floor(Math.random() * 100);
                                        const color = this.getHeatmapColor(intensity);
                                        return `
                                            <div class="heatmap-cell" style="background-color: ${color};" 
                                                 title="Sector ${row+1}-${col+1}: ${intensity} grievances">
                                                <span class="cell-label">${row+1}-${col+1}</span>
                                                <span class="cell-count">${intensity}</span>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            `).join('')}
                        </div>
                        <div class="heatmap-legend">
                            <div class="legend-title">Grievance Density</div>
                            <div class="legend-gradient">
                                <span>Low</span>
                                <div class="gradient-bar"></div>
                                <span>High</span>
                            </div>
                            <div class="legend-notes">
                                <p><i class="fas fa-info-circle"></i> Hover over cells to see details</p>
                                <p><i class="fas fa-exclamation-triangle"></i> Red areas need immediate attention</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="heatmap-insights">
                        <h4><i class="fas fa-lightbulb"></i> Insights</h4>
                        <ul>
                            <li>Highest density in Sector 3-5 (Medical zone)</li>
                            <li>Increasing trend in Sector 1-2 (Entry gates)</li>
                            <li>Low activity in Sector 6-7 (Parking areas)</li>
                            <li>Recommend deploying additional staff to Sector 3</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Style the gradient bar
        const gradientBar = modal.querySelector('.gradient-bar');
        gradientBar.style.background = 'linear-gradient(to right, #38a169, #d69e2e, #e53e3e)';
    }
    
    getHeatmapColor(intensity) {
        if (intensity < 30) return '#38a169'; // Green
        if (intensity < 70) return '#d69e2e'; // Yellow
        return '#e53e3e'; // Red
    }
    
    showSystemSettings() {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2><i class="fas fa-cog"></i> System Settings</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="settings-section">
                        <h4>AI Configuration</h4>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" checked> Enable AI Auto-Routing
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" checked> Enable Fake News Detection
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>
                                AI Confidence Threshold:
                                <input type="range" min="50" max="95" value="80">
                                <span class="value-display">80%</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="settings-section">
                        <h4>Notification Settings</h4>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" checked> Email Alerts for Emergency Cases
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" checked> SMS Alerts for High Priority
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>
                                Auto-refresh Interval:
                                <select>
                                    <option value="30">30 seconds</option>
                                    <option value="60" selected>1 minute</option>
                                    <option value="300">5 minutes</option>
                                    <option value="600">10 minutes</option>
                                </select>
                            </label>
                        </div>
                    </div>
                    
                    <div class="settings-actions">
                        <button class="btn-cancel">Cancel</button>
                        <button class="btn-save">Save Settings</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.querySelector('.btn-cancel').addEventListener('click', () => modal.remove());
        modal.querySelector('.btn-save').addEventListener('click', () => {
            this.showAlert('Settings saved successfully', 'success');
            modal.remove();
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Update range value display
        const rangeInput = modal.querySelector('input[type="range"]');
        const valueDisplay = modal.querySelector('.value-display');
        rangeInput.addEventListener('input', () => {
            valueDisplay.textContent = rangeInput.value + '%';
        });
    }
    
    updateSystemStatus() {
        const statusIndicator = document.querySelector('.status-indicator');
        const statusText = document.querySelector('.system-status span:nth-child(2)');
        
        // Simulate occasional issues
        const isError = Math.random() < 0.1; // 10% chance of error
        
        if (isError) {
            statusIndicator.className = 'status-indicator error';
            statusIndicator.style.background = '#e53e3e';
            statusText.textContent = 'System Degraded - Partial Outage';
        } else {
            statusIndicator.className = 'status-indicator active';
            statusIndicator.style.background = '#38a169';
            statusText.textContent = 'All Systems Operational';
        }
    }
    
    updateLastUpdateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });
        
        const updateElement = document.getElementById('lastUpdateTime');
        if (updateElement) {
            updateElement.textContent = timeString;
        }
    }
    
    startRealTimeUpdates() {
        // Simulate real-time updates every 10 seconds
        setInterval(() => {
            this.loadDashboardData();
        }, 10000);
    }
    
    showAlert(message, type = 'info') {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `admin-alert alert-${type}`;
        alert.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="alert-close">&times;</button>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .admin-alert {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 0.75rem;
                z-index: 10000;
                animation: slideIn 0.3s ease;
                border-left: 4px solid;
            }
            
            .alert-success {
                border-left-color: #38a169;
            }
            
            .alert-warning {
                border-left-color: #d69e2e;
            }
            
            .alert-error {
                border-left-color: #e53e3e;
            }
            
            .alert-close {
                background: none;
                border: none;
                font-size: 1.25rem;
                cursor: pointer;
                color: #a0aec0;
                margin-left: auto;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(alert);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }, 5000);
        
        // Close button
        alert.querySelector('.alert-close').addEventListener('click', () => {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        });
        
        // Add slideOut animation
        const slideOutStyle = document.createElement('style');
        slideOutStyle.textContent = `
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(slideOutStyle);
    }
    
    lightenColor(color, percent) {
        // Helper function to lighten colors
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = (num >> 8 & 0x00FF) + amt;
        const B = (num & 0x0000FF) + amt;
        
        return "#" + (
            0x1000000 + 
            (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + 
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 + 
            (B < 255 ? B < 1 ? 0 : B : 255)
        ).toString(16).slice(1);
    }
}

// Initialize admin manager when admin dashboard is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('adminDashboard')) {
        const adminManager = new AdminManager();
        window.adminManager = adminManager;
    }
});