// i18n.js - Complete Internationalization System
class I18nManager {
    constructor() {
        this.currentLang = 'en';
        this.fallbackLang = 'en';
        this.translations = {};
        this.loadedLanguages = new Set(['en']);
        this.init();
    }

    async init() {
        await this.loadLanguage('en'); // Load English by default
        this.detectBrowserLanguage();
        this.setupEventListeners();
        this.setupTTS();
    }

    async loadLanguage(langCode) {
        if (this.loadedLanguages.has(langCode)) return;
        
        try {
            const response = await fetch(`/locales/${langCode}.json`);
            this.translations[langCode] = await response.json();
            this.loadedLanguages.add(langCode);
            console.log(`🌐 Loaded language: ${langCode}`);
        } catch (error) {
            console.warn(`Failed to load language ${langCode}:`, error);
            if (langCode !== this.fallbackLang) {
                await this.loadLanguage(this.fallbackLang);
            }
        }
    }

    detectBrowserLanguage() {
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0].toLowerCase();
        
        const supportedLangs = ['en', 'hi', 'mr', 'ta', 'te', 'bn', 'gu', 'pa'];
        if (supportedLangs.includes(langCode)) {
            this.setLanguage(langCode);
        }
    }

    setLanguage(langCode) {
        if (!this.loadedLanguages.has(langCode)) {
            this.loadLanguage(langCode).then(() => {
                this.applyLanguage(langCode);
            });
        } else {
            this.applyLanguage(langCode);
        }
    }

    applyLanguage(langCode) {
        this.currentLang = langCode;
        document.documentElement.lang = langCode;
        document.documentElement.dir = this.isRTL(langCode) ? 'rtl' : 'ltr';
        
        // Update all translatable elements
        this.updatePageContent();
        
        // Save preference
        localStorage.setItem('preferredLanguage', langCode);
        
        // Dispatch event
        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: langCode }
        }));
        
        // Update UI
        this.updateLanguageSelector();
        
        console.log(`🌐 Language changed to: ${langCode}`);
    }

    isRTL(langCode) {
        return ['ar', 'he', 'fa', 'ur'].includes(langCode);
    }

    t(key, params = {}) {
        const langData = this.translations[this.currentLang] || this.translations[this.fallbackLang];
        let translation = this.getNested(langData, key) || key;
        
        // Replace parameters
        Object.keys(params).forEach(param => {
            translation = translation.replace(`{{${param}}}`, params[param]);
        });
        
        return translation;
    }

    getNested(obj, path) {
        return path.split('.').reduce((o, p) => (o && o[p] !== undefined) ? o[p] : null, obj);
    }

    updatePageContent() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else if (element.tagName === 'IMG' && element.hasAttribute('alt')) {
                element.alt = translation;
            } else {
                element.textContent = translation;
            }
        });

        // Update all elements with data-i18n-html attribute
        document.querySelectorAll('[data-i18n-html]').forEach(element => {
            const key = element.getAttribute('data-i18n-html');
            element.innerHTML = this.t(key);
        });

        // Update all elements with data-i18n-title attribute
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });

        // Update all elements with data-i18n-aria-label attribute
        document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria-label');
            element.setAttribute('aria-label', this.t(key));
        });
    }

    updateLanguageSelector() {
        const currentLangElement = document.getElementById('currentLang');
        if (currentLangElement) {
            const langNames = {
                'en': 'English',
                'hi': 'हिंदी',
                'mr': 'मराठी',
                'ta': 'தமிழ்',
                'te': 'తెలుగు',
                'bn': 'বাংলা',
                'gu': 'ગુજરાતી',
                'pa': 'ਪੰਜਾਬੀ'
            };
            currentLangElement.textContent = langNames[this.currentLang] || 'English';
        }

        // Update active state in dropdown
        document.querySelectorAll('.lang-option').forEach(option => {
            if (option.dataset.lang === this.currentLang) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }

    setupEventListeners() {
        // Language selector dropdown
        const langSelectorBtn = document.getElementById('langSelectorBtn');
        const langDropdown = document.querySelector('.lang-dropdown-menu');

        if (langSelectorBtn && langDropdown) {
            langSelectorBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langDropdown.classList.toggle('show');
            });

            document.querySelectorAll('.lang-option').forEach(option => {
                option.addEventListener('click', () => {
                    const langCode = option.dataset.lang;
                    this.setLanguage(langCode);
                    langDropdown.classList.remove('show');
                });
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                langDropdown.classList.remove('show');
            });
        }

        // Load saved preference
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && this.loadedLanguages.has(savedLang)) {
            this.setLanguage(savedLang);
        }
    }

    setupTTS() {
        const ttsBtn = document.getElementById('ttsBtn');
        if (!ttsBtn) return;

        let speech = null;
        
        ttsBtn.addEventListener('click', () => {
            if ('speechSynthesis' in window) {
                if (speechSynthesis.speaking) {
                    speechSynthesis.cancel();
                    ttsBtn.classList.remove('active');
                    return;
                }

                // Get text to speak (current page content or selected text)
                let textToSpeak = '';
                
                if (window.getSelection().toString().length > 0) {
                    textToSpeak = window.getSelection().toString();
                } else {
                    // Speak main content
                    const mainContent = document.querySelector('main') || document.body;
                    textToSpeak = this.extractReadableText(mainContent);
                }

                if (textToSpeak.trim()) {
                    speech = new SpeechSynthesisUtterance(textToSpeak);
                    
                    // Set language based on current language
                    const langMap = {
                        'en': 'en-IN',
                        'hi': 'hi-IN',
                        'mr': 'mr-IN',
                        'ta': 'ta-IN',
                        'te': 'te-IN',
                        'bn': 'bn-IN',
                        'gu': 'gu-IN',
                        'pa': 'pa-IN'
                    };
                    
                    speech.lang = langMap[this.currentLang] || 'en-IN';
                    speech.rate = 0.9;
                    speech.pitch = 1;
                    speech.volume = 1;

                    speech.onstart = () => {
                        ttsBtn.classList.add('active');
                    };

                    speech.onend = () => {
                        ttsBtn.classList.remove('active');
                    };

                    speech.onerror = (error) => {
                        console.error('Speech synthesis error:', error);
                        ttsBtn.classList.remove('active');
                    };

                    speechSynthesis.speak(speech);
                }
            } else {
                alert(this.t('tts_not_supported'));
            }
        });
    }

    extractReadableText(element) {
        // Clone element to avoid modifying original
        const clone = element.cloneNode(true);
        
        // Remove non-essential elements
        clone.querySelectorAll('script, style, nav, footer, header, .no-tts').forEach(el => el.remove());
        
        // Get text content
        return clone.textContent.replace(/\s+/g, ' ').trim();
    }

    // Auto-translate input text
    async translateText(text, targetLang = this.currentLang, sourceLang = 'auto') {
        try {
            // Check cache first
            const cacheKey = `translation:${sourceLang}:${targetLang}:${hashCode(text)}`;
            const cached = localStorage.getItem(cacheKey);
            
            if (cached) {
                return JSON.parse(cached);
            }

            // Use translation service
            const response = await fetch('/api/translate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text: text,
                    source_lang: sourceLang,
                    target_lang: targetLang
                })
            });

            if (!response.ok) {
                throw new Error('Translation failed');
            }

            const result = await response.json();
            
            // Cache result
            localStorage.setItem(cacheKey, JSON.stringify(result));
            
            return result;
        } catch (error) {
            console.error('Translation error:', error);
            return { translated_text: text, confidence: 0 };
        }
    }

    // Format dates according to locale
    formatDate(date, options = {}) {
        const localeMap = {
            'en': 'en-IN',
            'hi': 'hi-IN',
            'mr': 'mr-IN',
            'ta': 'ta-IN',
            'te': 'te-IN',
            'bn': 'bn-IN',
            'gu': 'gu-IN',
            'pa': 'pa-IN'
        };

        const locale = localeMap[this.currentLang] || 'en-IN';
        
        return new Intl.DateTimeFormat(locale, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            ...options
        }).format(new Date(date));
    }

    // Format numbers according to locale
    formatNumber(number, options = {}) {
        const localeMap = {
            'en': 'en-IN',
            'hi': 'hi-IN',
            'mr': 'mr-IN',
            'ta': 'ta-IN',
            'te': 'te-IN',
            'bn': 'bn-IN',
            'gu': 'gu-IN',
            'pa': 'pa-IN'
        };

        const locale = localeMap[this.currentLang] || 'en-IN';
        
        return new Intl.NumberFormat(locale, {
            maximumFractionDigits: 2,
            ...options
        }).format(number);
    }
}

// Helper function for cache key
function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return hash;
}

// Initialize i18n globally
const i18n = new I18nManager();
window.i18n = i18n;

// Export for use in other modules
export default i18n;