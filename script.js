// ============================================
// EWU UniGuide - Bilingual Rule-Based Chatbot
// ============================================

// CONFIGURATION
const CONFIG = {
    typingSpeed: 20,
    botDelay: 800,
};

// CHATBOT STATE
const chatState = {
    conversationHistory: [],
    isFirstMessage: true,
    currentLanguage: null, // Always start fresh - no localStorage persistence
    typingAnimationId: 0   // Unique ID for each typing animation
};

// Language Configuration
const LANG_CONFIG = {
    en: {
        greeting: `Hello! I am <strong>EWU UniGuide</strong>. How can I help you with your academic journey at East West University today?

I can assist you with:
• Admission & Program Information
• Fees & Scholarships
• Faculty & Staff Contacts
• Lab Facilities
• Research & Achievements

Feel free to ask me anything!`,
        placeholder: "Ask me anything about EWU CSE...",
        statusOnline: "Online",
        fallbackMessage: `I can't help you right now! If your question is relevant to the EWU CSE department, please go to the website: <a href="https://fse.ewubd.edu/computer-science-engineering" target="_blank">https://fse.ewubd.edu/computer-science-engineering</a>`,
        outOfScopeMessage: "I am designed to assist only with East West University related inquiries.",
        invalidCourseMessage: `Sorry, the course code you entered was not found in our database. Please verify if the code is correct.<br><br>Our course codes are usually 3 letters followed by 3 digits. Example: CSE103, MAT101, ENG102 etc.`,
        knowledgeBase: EXTENDED_KNOWLEDGE_BASE
    },
    bn: {
        greeting: `হ্যালো! আমি <strong>EWU UniGuide</strong>। আজ ইস্ট ওয়েস্ট ইউনিভার্সিটিতে আপনার একাডেমিক যাত্রায় আমি আপনাকে কীভাবে সাহায্য করতে পারি?

আমি আপনাকে সাহায্য করতে পারি:
• ভর্তি ও প্রোগ্রাম তথ্য
• ফি ও বৃত্তি
• ফ্যাকাল্টি ও স্টাফ যোগাযোগ
• ল্যাব সুবিধা
• গবেষণা ও অর্জন

নির্দ্বিধায় আমাকে কিছু জিজ্ঞাসা করুন!`,
        placeholder: "EWU CSE সম্পর্কে আমাকে কিছু জিজ্ঞাসা করুন...",
        statusOnline: "অনলাইন",
        fallbackMessage: `আমি এখন আপনাকে সাহায্য করতে পারছি না! যদি আপনার প্রশ্ন EWU CSE বিভাগের সাথে প্রাসঙ্গিক হয়, অনুগ্রহ করে ওয়েবসাইটে যান: <a href="https://fse.ewubd.edu/computer-science-engineering" target="_blank">https://fse.ewubd.edu/computer-science-engineering</a>`,
        outOfScopeMessage: "আমি শুধুমাত্র ইস্ট ওয়েস্ট ইউনিভার্সিটি সম্পর্কিত জিজ্ঞাসায় সহায়তা করার জন্য ডিজাইন করা হয়েছে।",
        invalidCourseMessage: `দুঃখিত, আপনি যে কোর্স কোডটি লিখেছেন তা আমাদের ডাটাবেসে খুঁজে পাওয়া যায়নি। দয়া করে কোডটি সঠিক কিনা যাচাই করুন।<br><br>আমাদের কোর্স কোডগুলো সাধারণত ৩টি অক্ষর ও ৩টি সংখ্যা দিয়ে হয়। উদাহরণ: CSE103, MAT101, ENG102 ইত্যাদি।`,
        knowledgeBase: BANGLA_KNOWLEDGE_BASE
    }
};

// Quick suggestions - Bilingual
const QUICK_SUGGESTIONS = {
    en: [
        "B.Sc. Program",
        "M.Sc. Program",
        "Scholarships",
        "Faculty List",
        "Lab Facilities",
        "Contact Info"
    ],
    bn: [
        "বি.এসসি. প্রোগ্রাম",
        "এম.এসসি. প্রোগ্রাম",
        "বৃত্তি",
        "ফ্যাকাল্টি তালিকা",
        "ল্যাব সুবিধা",
        "যোগাযোগের তথ্য"
    ]
};

// ============================================
// INITIALIZATION
// ============================================

function initializeChatbot() {
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');

    if (chatState.currentLanguage) {
        updateUILanguage();
        displayGreeting();
        displaySuggestions(QUICK_SUGGESTIONS[chatState.currentLanguage]);
    } else {
        displayLanguageSelection();
    }

    sendButton.addEventListener('click', handleUserMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleUserMessage();
        }
    });
}

// ============================================
// LANGUAGE SELECTION
// ============================================

function displayLanguageSelection() {
    const greetingDiv = document.createElement('div');
    greetingDiv.className = 'message bot';
    greetingDiv.innerHTML = `
        <div class="avatar" style="background-image: url('bot-avatar.png'); background-color: white;"></div>
        <div class="message-content">
            <div class="bubble">
                <strong>Good Afternoon!</strong> 👋<br><br>
                Welcome to <strong>EWU UniGuide</strong>
            </div>
        </div>
    `;

    document.getElementById('chatMessages').appendChild(greetingDiv);
    scrollToBottom();

    setTimeout(() => {
        const langDiv = document.createElement('div');
        langDiv.className = 'message bot';
        langDiv.innerHTML = `
            <div class="avatar" style="background-image: url('bot-avatar.png'); background-color: white;"></div>
            <div class="message-content">
                <div class="bubble language-selection-bubble">
                    <div class="lang-prompt">
                        <p>Please select your preferred language</p>
                        <p class="lang-prompt-bn">অনুগ্রহ করে আপনার পছন্দের ভাষা নির্বাচন করুন</p>
                    </div>
                    <div class="language-selection-buttons">
                        <button class="lang-select-btn" onclick="selectLanguageFromChat('en')">
                            <span>English</span>
                        </button>
                        <button class="lang-select-btn" onclick="selectLanguageFromChat('bn')">
                            <span>বাংলা</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('chatMessages').appendChild(langDiv);
        scrollToBottom();
    }, 800);
}

function selectLanguageFromChat(lang) {
    chatState.currentLanguage = lang;
    // No localStorage - always start fresh on page reload

    updateUILanguage();

    document.getElementById('chatMessages').innerHTML = '';
    displayGreeting();
    displaySuggestions(QUICK_SUGGESTIONS[chatState.currentLanguage]);
}

function toggleLanguage() {
    const newLang = chatState.currentLanguage === 'en' ? 'bn' : 'en';
    chatState.currentLanguage = newLang;
    // No localStorage - always start fresh on page reload

    updateUILanguage();

    document.getElementById('chatMessages').innerHTML = '';
    chatState.isFirstMessage = true;
    displayGreeting();
    displaySuggestions(QUICK_SUGGESTIONS[chatState.currentLanguage]);
}

function updateUILanguage() {
    const config = LANG_CONFIG[chatState.currentLanguage];

    document.getElementById('userInput').placeholder = config.placeholder;
    document.getElementById('statusText').textContent = config.statusOnline;
    document.getElementById('currentLang').textContent = chatState.currentLanguage.toUpperCase();
}

// ============================================
// MESSAGE HANDLING
// ============================================

function displayGreeting() {
    const config = LANG_CONFIG[chatState.currentLanguage];
    displayBotMessage(config.greeting, [], []);
}

function handleUserMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();

    if (!message) return;

    // Cancel any ongoing typing animation and show full message immediately
    completeAllTypingAnimations();

    // Increment animation ID to invalidate any ongoing animations
    chatState.typingAnimationId++;

    displayUserMessage(message);
    input.value = '';

    setTimeout(() => {
        processUserQuery(message);
    }, CONFIG.botDelay);
}

// Complete all ongoing typing animations immediately
function completeAllTypingAnimations() {
    // Find all typing elements with pending content
    const typingElements = document.querySelectorAll('.typing-text[data-full-html]');

    typingElements.forEach(element => {
        const fullHtml = element.getAttribute('data-full-html');
        if (fullHtml) {
            // Show full content immediately
            element.innerHTML = fullHtml;
            element.removeAttribute('data-full-html');

            // Hide cursor
            const cursor = element.parentElement.querySelector('.typing-cursor');
            if (cursor) cursor.style.display = 'none';

            // Trigger completion callback if stored
            const messageDiv = element.closest('.message');
            if (messageDiv && messageDiv._typingCallback) {
                messageDiv._typingCallback();
                messageDiv._typingCallback = null;
            }
        }
    });
}

function processUserQuery(query) {
    const lowerQuery = query.toLowerCase();
    const config = LANG_CONFIG[chatState.currentLanguage];

    if (isOutOfScope(lowerQuery)) {
        displayBotMessage(config.outOfScopeMessage, [], []);
        return;
    }

    // Check if the query contains a course code pattern (e.g., CSE103, CSE999)
    const courseCodeMatch = lowerQuery.match(/\b(cse|mat|eng|phy|che|sta)\d{3}\b/i);

    if (courseCodeMatch) {
        // Extract the course code from the query
        const courseCode = courseCodeMatch[0].toLowerCase();

        // Find a match that specifically has this course code in its keywords
        const match = findCourseMatch(lowerQuery, courseCode);

        if (match) {
            const relatedQuestions = match.related || generateGenericRelated(match.category);
            const quickActions = generateQuickActions(match.category);
            displayBotMessage(match.answer, relatedQuestions, quickActions);
        } else {
            // Course code pattern found but no matching course entry
            displayBotMessage(config.invalidCourseMessage, [], QUICK_SUGGESTIONS[chatState.currentLanguage]);
        }
        return;
    }

    // Regular query processing
    const match = findBestMatch(lowerQuery);

    if (match) {
        const relatedQuestions = match.related || generateGenericRelated(match.category);
        const quickActions = generateQuickActions(match.category);
        displayBotMessage(match.answer, relatedQuestions, quickActions);
    } else {
        displayBotMessage(config.fallbackMessage, [], QUICK_SUGGESTIONS[chatState.currentLanguage]);
    }
}

function isOutOfScope(query) {
    const outOfScopeKeywords = [
        "president", "prime minister", "solve", "calculate", "math problem",
        "weather", "news", "stock", "music", "movie", "recipe",
        "translate", "meaning", "definition", "how to cook", "sports score"
    ];

    return outOfScopeKeywords.some(keyword => query.includes(keyword));
}

function containsCourseCodePattern(query) {
    // Pattern to match course codes like CSE103, MAT101, ENG102, PHY109, etc.
    const courseCodePattern = /\b(cse|mat|eng|phy|che|sta)\d{3}\b/i;
    return courseCodePattern.test(query);
}

function findCourseMatch(query, courseCode) {
    // Find a knowledge base entry that specifically has this course code in its keywords
    const config = LANG_CONFIG[chatState.currentLanguage];
    const knowledgeBase = config.knowledgeBase;

    if (typeof knowledgeBase === 'undefined') {
        return null;
    }

    for (const entry of knowledgeBase) {
        // Check if any keyword exactly matches the course code
        for (const keyword of entry.keywords) {
            if (keyword.toLowerCase() === courseCode) {
                return entry;
            }
        }
    }

    return null;
}

function findBestMatch(query) {
    let bestMatch = null;
    let highestScore = 0;

    const config = LANG_CONFIG[chatState.currentLanguage];
    const knowledgeBase = config.knowledgeBase;

    if (typeof knowledgeBase === 'undefined') {
        console.error("Knowledge base not loaded for language:", chatState.currentLanguage);
        return null;
    }

    for (const entry of knowledgeBase) {
        let score = 0;
        let matchedKeywords = 0;

        for (const keyword of entry.keywords) {
            if (query.includes(keyword)) {
                score += keyword.length * 2;
                matchedKeywords++;

                if (new RegExp(`\\b${keyword}\\b`).test(query)) {
                    score += 5;
                }
            }
        }

        if (matchedKeywords > 0) {
            const coverage = matchedKeywords / entry.keywords.length;
            score += coverage * 10;
        }

        if (score > highestScore) {
            highestScore = score;
            bestMatch = entry;
        }
    }

    return highestScore > 3 ? bestMatch : null;
}


function generateGenericRelated(category) {
    const lang = chatState.currentLanguage;

    if (lang === 'bn') {
        switch (category) {
            case 'Faculty':
            case 'ফ্যাকাল্টি':
                return ["চেয়ারপার্সন কে?", "ফ্যাকাল্টি তালিকা দেখান"];
            case 'Courses':
            case 'কোর্স':
                return ["মোট ক্রেডিট কত?", "কোর্স ফ্লো দেখান"];
            case 'Fees & Scholarships':
            case 'ফি ও বৃত্তি':
                return ["টিউশন ফি কত?", "কী কী বৃত্তি পাওয়া যায়?"];
            default:
                return ["বিভাগের সাথে যোগাযোগ করুন", "ওয়েবসাইট দেখুন"];
        }
    } else {
        switch (category) {
            case 'Faculty':
            case 'ফ্যাকাল্টি':
                return ["Who is the Chairperson?", "Show me the faculty list"];
            case 'Courses':
            case 'কোর্স':
                return ["What are the total credits?", "Show me the course flow"];
            case 'Fees & Scholarships':
            case 'ফি ও বৃত্তি':
                return ["What is the tuition fee?", "What scholarships are available?"];
            default:
                return ["Contact the department", "Visit the website"];
        }
    }
}

function generateQuickActions(category) {
    const lang = chatState.currentLanguage;
    const actions = [];

    if (lang === 'bn') {
        if (category !== 'Fees & Scholarships' && category !== 'ফি ও বৃত্তি') actions.push("বৃত্তি");
        if (category !== 'Undergraduate' && category !== 'Graduate' && category !== 'স্নাতক') actions.push("প্রোগ্রামসমূহ");
        if (category !== 'Faculty' && category !== 'ফ্যাকাল্টি') actions.push("ফ্যাকাল্টি তালিকা");
    } else {
        if (category !== 'Fees & Scholarships' && category !== 'ফি ও বৃত্তি') actions.push("Scholarships");
        if (category !== 'Undergraduate' && category !== 'Graduate' && category !== 'স্নাতক') actions.push("Programs");
        if (category !== 'Faculty' && category !== 'ফ্যাকাল্টি') actions.push("Faculty List");
    }

    return actions.slice(0, 3);
}

// ============================================
// UI DISPLAY FUNCTIONS
// ============================================

function displayUserMessage(message) {
    const messagesContainer = document.getElementById('chatMessages');

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `
        <div class="message-content">
            <div class="bubble">${escapeHtml(message)}</div>
        </div>
        <div class="avatar" style="background-image: url('user-avatar.png');"></div>
    `;

    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function displayBotMessage(message, relatedQuestions = [], quickActions = []) {
    const messagesContainer = document.getElementById('chatMessages');

    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="avatar" style="background-image: url('bot-avatar.png'); background-color: white;"></div>
        <div class="message-content">
            <div class="bubble">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        </div>
    `;

    messagesContainer.appendChild(typingDiv);
    scrollToBottom();

    setTimeout(() => {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';

        // Create the message structure with empty bubble for typing effect
        messageDiv.innerHTML = `
            <div class="avatar" style="background-image: url('bot-avatar.png'); background-color: white;"></div>
            <div class="message-content">
                <div class="bubble">
                    <span class="typing-text"></span><span class="typing-cursor">|</span>
                </div>
            </div>
        `;

        messagesContainer.appendChild(messageDiv);
        scrollToBottom();

        // Get the typing text element
        const typingTextElement = messageDiv.querySelector('.typing-text');
        const cursorElement = messageDiv.querySelector('.typing-cursor');

        // Type out the message character by character
        typeText(typingTextElement, message, 0, () => {
            // Remove cursor after typing is done
            if (cursorElement) {
                cursorElement.style.display = 'none';
            }

            // Add related questions and quick actions after typing completes
            const bubbleElement = messageDiv.querySelector('.bubble');

            if (relatedQuestions.length > 0) {
                const relatedHtml = `
                    <div class="related-questions" style="opacity: 0; animation: fadeIn 0.3s ease forwards;">
                        <div class="related-label">You might also ask:</div>
                        <div class="related-chips">
                            ${relatedQuestions.map(q =>
                    `<button class="related-chip" onclick="handleQuickAction('${q}')">${q}</button>`
                ).join('')}
                        </div>
                    </div>`;
                bubbleElement.insertAdjacentHTML('beforeend', relatedHtml);
            }

            if (quickActions.length > 0) {
                const messageContent = messageDiv.querySelector('.message-content');
                const quickActionsHtml = '<div class="quick-actions" style="opacity: 0; animation: fadeIn 0.3s ease forwards;">' +
                    quickActions.map(action =>
                        `<button class="action-chip" onclick="handleQuickAction('${action}')">${action}</button>`
                    ).join('') +
                    '</div>';
                messageContent.insertAdjacentHTML('beforeend', quickActionsHtml);
            }

            scrollToBottom();
        });
    }, CONFIG.botDelay);
}

// Typing animation function with ID-based cancellation
function typeText(element, html, index, callback, animationId) {
    const typingSpeed = CONFIG.typingSpeed || 15;

    // On first call, store full HTML and set animation ID
    if (index === 0) {
        animationId = chatState.typingAnimationId;
        element.innerHTML = '';
        element.setAttribute('data-full-html', html);
        element.setAttribute('data-animation-id', animationId);

        // Store callback on parent message div
        const messageDiv = element.closest('.message');
        if (messageDiv) {
            messageDiv._typingCallback = callback;
        }
    }

    // Check if this animation is still valid (not cancelled by a newer one)
    const currentAnimationId = parseInt(element.getAttribute('data-animation-id'));
    if (currentAnimationId !== chatState.typingAnimationId) {
        return; // This animation was cancelled
    }

    if (index < html.length) {
        // Handle HTML tags - add entire tag at once
        if (html[index] === '<') {
            const tagEnd = html.indexOf('>', index);
            if (tagEnd !== -1) {
                element.innerHTML += html.substring(index, tagEnd + 1);
                setTimeout(() => typeText(element, html, tagEnd + 1, callback, animationId), 0);
                return;
            }
        }

        // Handle HTML entities like &nbsp;
        if (html[index] === '&') {
            const entityEnd = html.indexOf(';', index);
            if (entityEnd !== -1 && entityEnd - index < 10) {
                element.innerHTML += html.substring(index, entityEnd + 1);
                setTimeout(() => typeText(element, html, entityEnd + 1, callback, animationId), typingSpeed);
                return;
            }
        }

        // Add single character
        element.innerHTML += html[index];

        // Scroll periodically
        if (index % 20 === 0) {
            scrollToBottom();
        }

        setTimeout(() => typeText(element, html, index + 1, callback, animationId), typingSpeed);
    } else {
        // Typing complete - clean up
        element.removeAttribute('data-full-html');
        element.removeAttribute('data-animation-id');

        const messageDiv = element.closest('.message');
        if (messageDiv) {
            messageDiv._typingCallback = null;
        }

        if (callback) callback();
    }
}

function displaySuggestions(suggestions) {
    const container = document.getElementById('suggestionsContainer');
    container.innerHTML = '';

    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'suggestions-container';

    suggestions.forEach(suggestion => {
        const chip = document.createElement('button');
        chip.className = 'suggestion-chip';
        chip.textContent = suggestion;
        chip.onclick = () => handleQuickAction(suggestion);
        suggestionsDiv.appendChild(chip);
    });

    container.appendChild(suggestionsDiv);
}

function handleQuickAction(action) {
    const input = document.getElementById('userInput');
    input.value = action;
    handleUserMessage();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function scrollToBottom() {
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', initializeChatbot);
