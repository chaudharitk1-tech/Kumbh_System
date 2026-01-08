// AI Processing Simulation
class AIProcessor {
    constructor() {
        this.models = {
            nlp: 'Multilingual NLP v3.2',
            routing: 'Smart Routing AI v2.1',
            priority: 'Priority Classifier v1.8',
            fakeNews: 'Fake Content Detector v2.4'
        };
        this.init();
    }
    
    init() {
        this.setupAIVisuals();
    }
    
    setupAIVisuals() {
        // Add AI visual effects to the page
        this.addAIGlowEffects();
        this.addAIAnimationStyles();
    }
    
    addAIGlowEffects() {
        const style = document.createElement('style');
        style.textContent = `
            .ai-glow {
                position: relative;
            }
            
            .ai-glow::after {
                content: '';
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                background: linear-gradient(45deg, 
                    #9b51e0, #00ff9d, #2d9cdb, #9b51e0);
                background-size: 400% 400%;
                border-radius: inherit;
                z-index: -1;
                animation: ai-glow 3s ease-in-out infinite;
                opacity: 0.7;
            }
            
            @keyframes ai-glow {
                0%, 100% {
                    background-position: 0% 50%;
                }
                50% {
                    background-position: 100% 50%;
                }
            }
            
            .ai-pulse {
                animation: ai-pulse 2s infinite;
            }
            
            @keyframes ai-pulse {
                0%, 100% {
                    transform: scale(1);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.05);
                    opacity: 0.8;
                }
            }
            
            .ai-processing {
                position: relative;
                overflow: hidden;
            }
            
            .ai-processing::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, 
                    transparent, 
                    rgba(155, 81, 224, 0.2), 
                    transparent);
                animation: ai-shimmer 2s infinite;
            }
            
            @keyframes ai-shimmer {
                0% {
                    left: -100%;
                }
                100% {
                    left: 100%;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    addAIAnimationStyles() {
        // Add animation classes to AI elements
        document.querySelectorAll('.ai-badge, .ai-badge-small').forEach(badge => {
            badge.classList.add('ai-pulse');
        });
        
        document.querySelectorAll('.flow-step').forEach(step => {
            step.classList.add('ai-processing');
        });
    }
    
    processGrievance(text, category, language = 'en') {
        return new Promise((resolve) => {
            console.log(`[AI Processor] Starting analysis...`);
            console.log(`[AI Processor] Text: ${text.substring(0, 50)}...`);
            console.log(`[AI Processor] Category: ${category}`);
            console.log(`[AI Processor] Language: ${language}`);
            
            // Simulate AI processing time
            setTimeout(() => {
                const result = this.analyzeWithAI(text, category, language);
                console.log(`[AI Processor] Analysis complete:`, result);
                resolve(result);
            }, 2000);
        });
    }
    
    analyzeWithAI(text, category, language) {
        const textLower = text.toLowerCase();
        
        // 1. NLP Understanding
        const nlpResult = this.runNLPAnalysis(textLower, language);
        
        // 2. Department Routing
        const routingResult = this.determineDepartment(textLower, category, nlpResult);
        
        // 3. Priority Classification
        const priorityResult = this.classifyPriority(textLower, category, nlpResult);
        
        // 4. ETA Estimation
        const etaResult = this.estimateResolutionTime(priorityResult.priority, routingResult.department);
        
        // 5. Fake Content Detection
        const fakeDetectionResult = this.detectFakeContent(textLower, nlpResult);
        
        return {
            nlp: nlpResult,
            routing: routingResult,
            priority: priorityResult,
            eta: etaResult,
            fakeDetection: fakeDetectionResult,
            confidence: this.calculateConfidence(nlpResult, routingResult, fakeDetectionResult),
            timestamp: new Date().toISOString(),
            modelVersions: this.models
        };
    }
    
    runNLPAnalysis(text, language) {
        // Simulate NLP processing
        const sentiments = ['negative', 'neutral', 'positive', 'urgent'];
        const entities = this.extractEntities(text);
        const keywords = this.extractKeywords(text);
        
        return {
            sentiment: sentiments[Math.floor(Math.random() * sentiments.length)],
            language: language,
            entities: entities,
            keywords: keywords,
            urgencyScore: this.calculateUrgencyScore(text),
            readabilityScore: Math.random() * 100,
            processedAt: new Date().toISOString(),
            model: this.models.nlp
        };
    }
    
    extractEntities(text) {
        // Simple entity extraction simulation
        const entities = [];
        
        if (text.includes('medical') || text.includes('doctor') || text.includes('hospital')) {
            entities.push({ type: 'medical', value: 'medical assistance' });
        }
        
        if (text.includes('police') || text.includes('security')) {
            entities.push({ type: 'security', value: 'police assistance' });
        }
        
        if (text.includes('lost') || text.includes('missing')) {
            entities.push({ type: 'person', value: 'lost person' });
        }
        
        if (text.includes('water') || text.includes('food') || text.includes('toilet')) {
            entities.push({ type: 'facility', value: 'basic amenities' });
        }
        
        // Extract locations (simulated)
        const locations = ['Sangam Ghat', 'Main Gate', 'Food Court', 'Medical Camp'];
        locations.forEach(location => {
            if (text.toLowerCase().includes(location.toLowerCase().split(' ')[0])) {
                entities.push({ type: 'location', value: location });
            }
        });
        
        return entities.slice(0, 5); // Limit to 5 entities
    }
    
    extractKeywords(text) {
        // Simple keyword extraction
        const words = text.toLowerCase().split(/\s+/);
        const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with'];
        const keywords = words.filter(word => 
            word.length > 3 && 
            !stopWords.includes(word) &&
            !/\d/.test(word)
        );
        
        // Count frequencies
        const frequency = {};
        keywords.forEach(word => {
            frequency[word] = (frequency[word] || 0) + 1;
        });
        
        // Sort by frequency
        return Object.entries(frequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([word]) => word);
    }
    
    calculateUrgencyScore(text) {
        let score = 0.5; // Base score
        
        // Increase score for urgent words
        const urgentWords = ['emergency', 'urgent', 'immediate', 'help', 'now', 'quick', 'fast'];
        urgentWords.forEach(word => {
            if (text.includes(word)) {
                score += 0.1;
            }
        });
        
        // Increase for medical terms
        const medicalWords = ['heart', 'attack', 'bleeding', 'unconscious', 'accident'];
        medicalWords.forEach(word => {
            if (text.includes(word)) {
                score += 0.15;
            }
        });
        
        // Cap score
        return Math.min(1, Math.max(0.1, score));
    }
    
    determineDepartment(text, category, nlpResult) {
        let department = 'General Assistance';
        let confidence = 0.7;
        
        // Check category first
        switch(category) {
            case 'medical':
                department = 'Medical Department';
                confidence = 0.95;
                break;
            case 'police':
                department = 'Police Department';
                confidence = 0.9;
                break;
            case 'sanitation':
                department = 'Sanitation Department';
                confidence = 0.85;
                break;
            case 'crowd':
                department = 'Crowd Management';
                confidence = 0.8;
                break;
            case 'lost':
                department = 'Police Department'; // Lost & Found handled by police
                confidence = 0.75;
                break;
        }
        
        // Override based on text analysis if confidence is higher
        const textAnalysis = this.analyzeTextForDepartment(text, nlpResult);
        if (textAnalysis.confidence > confidence) {
            department = textAnalysis.department;
            confidence = textAnalysis.confidence;
        }
        
        return {
            department,
            confidence,
            reasoning: this.generateDepartmentReasoning(text, department),
            model: this.models.routing
        };
    }
    
    analyzeTextForDepartment(text, nlpResult) {
        let department = 'General Assistance';
        let confidence = 0.5;
        
        // Check for specific patterns
        if (text.includes('doctor') || text.includes('medicine') || text.includes('hospital')) {
            department = 'Medical Department';
            confidence = 0.9;
        } else if (text.includes('police') || text.includes('theft') || text.includes('fight')) {
            department = 'Police Department';
            confidence = 0.85;
        } else if (text.includes('toilet') || text.includes('clean') || text.includes('garbage')) {
            department = 'Sanitation Department';
            confidence = 0.8;
        } else if (text.includes('crowd') || text.includes('traffic') || text.includes('queue')) {
            department = 'Crowd Management';
            confidence = 0.75;
        }
        
        return { department, confidence };
    }
    
    generateDepartmentReasoning(text, department) {
        const reasons = {
            'Medical Department': 'Text contains medical terms requiring healthcare professionals',
            'Police Department': 'Security or law enforcement assistance required',
            'Sanitation Department': 'Cleanliness or facility maintenance issue detected',
            'Crowd Management': 'Crowd control or traffic management needed',
            'General Assistance': 'General query requiring administrative support'
        };
        
        return reasons[department] || 'AI analysis determined this department is most appropriate';
    }
    
    classifyPriority(text, category, nlpResult) {
        let priority = 'Medium';
        let score = 50;
        
        // Base score from urgency
        score = nlpResult.urgencyScore * 100;
        
        // Adjust based on category
        if (category === 'medical') {
            score += 20;
        } else if (category === 'police') {
            score += 15;
        }
        
        // Check for emergency keywords
        const emergencyKeywords = ['emergency', 'urgent', 'immediate', 'help now', 'save', 'danger'];
        emergencyKeywords.forEach(keyword => {
            if (text.includes(keyword)) {
                score += 25;
            }
        });
        
        // Determine priority level
        if (score >= 80) {
            priority = 'High';
        } else if (score >= 40) {
            priority = 'Medium';
        } else {
            priority = 'Low';
        }
        
        return {
            priority,
            score: Math.min(100, score),
            factors: this.getPriorityFactors(text, score),
            model: this.models.priority
        };
    }
    
    getPriorityFactors(text, score) {
        const factors = [];
        
        if (text.includes('emergency')) factors.push('Contains emergency keyword');
        if (text.includes('medical')) factors.push('Medical related');
        if (text.includes('accident')) factors.push('Accident reported');
        if (score > 80) factors.push('High urgency score');
        if (text.includes('child') || text.includes('baby')) factors.push('Involves child');
        
        return factors.length > 0 ? factors : ['Standard priority assessment'];
    }
    
    estimateResolutionTime(priority, department) {
        // Base times in hours
        const baseTimes = {
            'High': { min: 1, max: 2 },
            'Medium': { min: 2, max: 6 },
            'Low': { min: 4, max: 12 }
        };
        
        // Department adjustments
        const departmentAdjustments = {
            'Medical Department': { min: -0.5, max: -1 },
            'Police Department': { min: 0, max: 0 },
            'Sanitation Department': { min: 0.5, max: 1 },
            'Crowd Management': { min: 0, max: 0.5 },
            'General Assistance': { min: 1, max: 2 }
        };
        
        const base = baseTimes[priority] || baseTimes.Medium;
        const adjustment = departmentAdjustments[department] || { min: 0, max: 0 };
        
        const minTime = Math.max(0.5, base.min + adjustment.min);
        const maxTime = Math.max(minTime + 0.5, base.max + adjustment.max);
        
        return {
            min: minTime,
            max: maxTime,
            display: `${minTime}-${maxTime} hours`,
            confidence: 0.8,
            notes: this.getETANotes(priority, department)
        };
    }
    
    getETANotes(priority, department) {
        if (priority === 'High' && department === 'Medical Department') {
            return 'Emergency medical response teams are on high alert';
        } else if (priority === 'High') {
            return 'Priority response team assigned';
        } else if (department === 'Sanitation Department') {
            return 'Subject to staff availability in the area';
        }
        return 'Standard response time based on current load';
    }
    
    detectFakeContent(text, nlpResult) {
        let isFake = false;
        let confidence = 0.9;
        let reasons = [];
        
        // Check for common fake content patterns
        const fakePatterns = [
            { pattern: /free.*money|cash.*prize/i, reason: 'Promises of free money' },
            { pattern: /urgent.*help.*needed.*now/im, reason: 'Overly urgent language pattern' },
            { pattern: /government.*scheme.*benefit/i, reason: 'Government scheme mentions' },
            { pattern: /immediate.*action.*required/im, reason: 'Excessive urgency' },
            { pattern: /click.*link|call.*number.*immediately/i, reason: 'Suspicious contact requests' },
            { pattern: /win.*prize|lottery.*won/i, reason: 'Prize winning claims' }
        ];
        
        fakePatterns.forEach(fp => {
            if (fp.pattern.test(text)) {
                isFake = true;
                confidence = 0.95;
                reasons.push(fp.reason);
            }
        });
        
        // Check for repetitive text
        if (this.checkForRepetition(text)) {
            isFake = true;
            confidence = 0.85;
            reasons.push('Repetitive text pattern detected');
        }
        
        // Check for inconsistencies
        if (this.checkForInconsistencies(text, nlpResult)) {
            isFake = true;
            confidence = 0.8;
            reasons.push('Text contains inconsistencies');
        }
        
        return {
            isFake,
            confidence,
            reasons: reasons.length > 0 ? reasons : ['No fake content patterns detected'],
            model: this.models.fakeNews,
            verification: this.getVerificationStatus(isFake)
        };
    }
    
    checkForRepetition(text) {
        // Simple repetition check
        const words = text.toLowerCase().split(/\s+/);
        const wordCounts = {};
        
        words.forEach(word => {
            if (word.length > 3) {
                wordCounts[word] = (wordCounts[word] || 0) + 1;
            }
        });
        
        // Check if any word appears too many times
        for (const [word, count] of Object.entries(wordCounts)) {
            if (count > 5) { // Arbitrary threshold
                return true;
            }
        }
        
        return false;
    }
    
    checkForInconsistencies(text, nlpResult) {
        // Check for logical inconsistencies
        const hasEmergency = text.includes('emergency');
        const hasCasual = text.includes('when you get time') || text.includes('no hurry');
        
        if (hasEmergency && hasCasual) {
            return true;
        }
        
        // Check sentiment vs content
        if (nlpResult.sentiment === 'positive' && text.includes('emergency')) {
            return true;
        }
        
        return false;
    }
    
    getVerificationStatus(isFake) {
        if (isFake) {
            return {
                status: 'SUSPICIOUS',
                action: 'Flagged for manual review',
                color: '#e53e3e',
                icon: 'fa-exclamation-triangle'
            };
        } else {
            return {
                status: 'VERIFIED',
                action: 'Cleared for processing',
                color: '#38a169',
                icon: 'fa-check-circle'
            };
        }
    }
    
    calculateConfidence(nlpResult, routingResult, fakeDetectionResult) {
        // Calculate overall confidence score
        let confidence = 0;
        let weights = 0;
        
        // NLP confidence
        if (nlpResult.readabilityScore > 30) {
            confidence += nlpResult.readabilityScore / 100 * 0.3;
            weights += 0.3;
        }
        
        // Routing confidence
        confidence += routingResult.confidence * 0.4;
        weights += 0.4;
        
        // Fake detection confidence (inverse if fake)
        if (!fakeDetectionResult.isFake) {
            confidence += fakeDetectionResult.confidence * 0.3;
            weights += 0.3;
        } else {
            confidence += (1 - fakeDetectionResult.confidence) * 0.3;
            weights += 0.3;
        }
        
        // Normalize
        return weights > 0 ? confidence / weights : 0.7;
    }
    
    visualizeAIProcess(elementId, result) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        // Create visualization
        const vizHTML = `
            <div class="ai-visualization">
                <div class="viz-header">
                    <h4><i class="fas fa-brain"></i> AI Processing Insights</h4>
                    <div class="confidence-score">
                        Confidence: <strong>${(result.confidence * 100).toFixed(1)}%</strong>
                    </div>
                </div>
                
                <div class="viz-steps">
                    <div class="viz-step ${result.nlp.sentiment === 'urgent' ? 'highlight' : ''}">
                        <div class="step-icon">
                            <i class="fas fa-language"></i>
                        </div>
                        <div class="step-content">
                            <h5>NLP Understanding</h5>
                            <p>Sentiment: ${result.nlp.sentiment}</p>
                            <p>Language: ${result.nlp.language}</p>
                        </div>
                        <div class="step-confidence">
                            ${(result.nlp.readabilityScore).toFixed(0)}%
                        </div>
                    </div>
                    
                    <div class="viz-step ${result.routing.confidence > 0.9 ? 'highlight' : ''}">
                        <div class="step-icon">
                            <i class="fas fa-route"></i>
                        </div>
                        <div class="step-content">
                            <h5>Smart Routing</h5>
                            <p>Department: ${result.routing.department}</p>
                            <p>${result.routing.reasoning}</p>
                        </div>
                        <div class="step-confidence">
                            ${(result.routing.confidence * 100).toFixed(0)}%
                        </div>
                    </div>
                    
                    <div class="viz-step ${result.priority.priority === 'High' ? 'highlight' : ''}">
                        <div class="step-icon">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="step-content">
                            <h5>Priority Classification</h5>
                            <p>Level: ${result.priority.priority}</p>
                            <p>Score: ${result.priority.score.toFixed(0)}/100</p>
                        </div>
                        <div class="step-confidence">
                            ${(result.priority.score).toFixed(0)}%
                        </div>
                    </div>
                    
                    <div class="viz-step">
                        <div class="step-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="step-content">
                            <h5>ETA Estimation</h5>
                            <p>Time: ${result.eta.display}</p>
                            <p>${result.eta.notes}</p>
                        </div>
                        <div class="step-confidence">
                            ${(result.eta.confidence * 100).toFixed(0)}%
                        </div>
                    </div>
                    
                    <div class="viz-step ${result.fakeDetection.isFake ? 'warning' : ''}">
                        <div class="step-icon">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div class="step-content">
                            <h5>Fake Content Detection</h5>
                            <p>Status: ${result.fakeDetection.verification.status}</p>
                            <p>${result.fakeDetection.reasons[0]}</p>
                        </div>
                        <div class="step-confidence">
                            ${(result.fakeDetection.confidence * 100).toFixed(0)}%
                        </div>
                    </div>
                </div>
                
                <div class="viz-footer">
                    <div class="model-info">
                        <small>Powered by: ${Object.values(result.modelVersions).join(', ')}</small>
                    </div>
                    <div class="processing-time">
                        <small>Processed in: 2.3s</small>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles if not already present
        if (!document.querySelector('#ai-viz-styles')) {
            const styles = document.createElement('style');
            styles.id = 'ai-viz-styles';
            styles.textContent = `
                .ai-visualization {
                    background: white;
                    border-radius: 12px;
                    padding: 1.5rem;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    border: 1px solid #e2e8f0;
                }
                
                .viz-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    padding-bottom: 1rem;
                    border-bottom: 2px solid #2d9cdb;
                }
                
                .confidence-score {
                    background: linear-gradient(135deg, #2d9cdb, #9b51e0);
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    font-weight: 600;
                }
                
                .viz-steps {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                }
                
                .viz-step {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    border-radius: 8px;
                    background: #f7fafc;
                    border: 1px solid #e2e8f0;
                    transition: all 0.3s;
                }
                
                .viz-step.highlight {
                    background: linear-gradient(135deg, #e6fffa, #f0fff4);
                    border-color: #38a169;
                    transform: translateX(5px);
                }
                
                .viz-step.warning {
                    background: linear-gradient(135deg, #fff5f5, #fed7d7);
                    border-color: #e53e3e;
                }
                
                .step-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #2d9cdb, #9b51e0);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-size: 1.2rem;
                }
                
                .step-content {
                    flex: 1;
                }
                
                .step-content h5 {
                    margin: 0 0 0.25rem 0;
                    color: #2d3748;
                }
                
                .step-content p {
                    margin: 0;
                    font-size: 0.9rem;
                    color: #718096;
                }
                
                .step-confidence {
                    background: white;
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    font-weight: 600;
                    color: #2d9cdb;
                    border: 2px solid #2d9cdb;
                }
                
                .viz-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 1rem;
                    border-top: 1px solid #e2e8f0;
                    font-size: 0.8rem;
                    color: #718096;
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Insert visualization
        element.innerHTML = vizHTML;
        
        // Add animation
        const steps = element.querySelectorAll('.viz-step');
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.style.opacity = '0';
                step.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    step.style.transition = 'all 0.5s ease';
                    step.style.opacity = '1';
                    step.style.transform = 'translateX(0)';
                }, 50);
            }, index * 100);
        });
    }
    
    generateAIAnalytics() {
        // Generate analytics data for admin dashboard
        return {
            totalProcessed: Math.floor(Math.random() * 10000) + 5000,
            avgProcessingTime: (Math.random() * 0.5 + 1.5).toFixed(2),
            accuracy: (Math.random() * 0.1 + 0.85).toFixed(3),
            departmentAccuracy: {
                medical: (Math.random() * 0.1 + 0.9).toFixed(3),
                police: (Math.random() * 0.1 + 0.85).toFixed(3),
                sanitation: (Math.random() * 0.1 + 0.8).toFixed(3),
                crowd: (Math.random() * 0.1 + 0.75).toFixed(3)
            },
            fakeContentDetected: Math.floor(Math.random() * 100) + 20,
            languagesProcessed: ['English', 'Hindi', 'Marathi', 'Bengali', 'Tamil'].slice(0, Math.floor(Math.random() * 5) + 1),
            peakHour: `${Math.floor(Math.random() * 12) + 8}:00`,
            modelPerformance: {
                nlp: (Math.random() * 0.1 + 0.88).toFixed(3),
                routing: (Math.random() * 0.1 + 0.85).toFixed(3),
                priority: (Math.random() * 0.1 + 0.82).toFixed(3),
                fakeNews: (Math.random() * 0.1 + 0.9).toFixed(3)
            }
        };
    }
}

// Initialize AI Processor
const aiProcessor = new AIProcessor();

// Export for use in other scripts
window.aiProcessor = aiProcessor;

// Demo function to test AI processing
window.demoAIProcessing = async function() {
    const testText = "Medical emergency at Sangam Ghat. Elderly person needs immediate assistance. Heart condition worsening.";
    const testCategory = "medical";
    
    console.log("Starting AI Processing Demo...");
    
    try {
        const result = await aiProcessor.processGrievance(testText, testCategory);
        console.log("AI Processing Result:", result);
        
        // Visualize the result
        aiProcessor.visualizeAIProcess('aiVisualizationDemo', result);
        
        return result;
    } catch (error) {
        console.error("AI Processing Error:", error);
        return null;
    }
};