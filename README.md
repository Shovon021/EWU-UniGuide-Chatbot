# EWU UniGuide Chatbot
### Your Smart Virtual Assistant for East West University CSE Department

![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge&logo=rss)
![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Platform](https://img.shields.io/badge/Platform-Web-4285F4?style=for-the-badge&logo=google-chrome&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**EWU UniGuide** is a robust, **client-side rule-based chatbot** designed to assist students, prospective applicants, and visitors with instant information regarding the Computer Science & Engineering (CSE) department at East West University.

---

## Why this Project?
In a busy university environment, students and visitors often struggle to find specific information quickly.
*   **Problem:** Administrative offices are busy, websites can be overwhelming, and finding specific answers (like "Who is the faculty for AI?" or "What is the tuition fee?") takes time.
*   **Solution:** A 24/7 instant assistant that provides accurate, specific answers without requiring a human operator.
*   **Privacy Focused:** No data leaves the user's browser. Everything runs locally.

## How is it Helpful?
*   **Instant Answers:** No waiting for email replies or office hours.
*   **Bilingual Support:** Fully functional in both **English** and **Bengali**.
*   **Comprehensive Knowledge:** Covers Admission, Fees, Faculty, Labs, Research, and Transport.
*   **Zero-Lag Experience:** Since it doesn't rely on a backend server for every query, responses are instantaneous.

---

## Algorithms and Techniques

This project utilizes a custom **Weighted Keyword Scoring Algorithm** to understand user intent without heavy AI libraries.

### The Logic Core (script.js)
The chatbot doesn't just look for a single word match; it intelligently calculates which "Answer" is the best fit for the user's "Question".

#### 1. Input Processing
*   **Normalization:** Converts all input to lowercase.
*   **Filter:** Removes special characters.
*   **Scope Check:** Immediately rejects irrelevant topics (e.g., "movies", "weather") to stay focused on university matters.

#### 2. The Scoring Algorithm
For every entry in our knowledge base, the bot calculates a **Match Score**:
1.  **Exact Keyword Match:** `+5 points` (e.g., user asks "tuition", matches keyword "tuition").
2.  **Partial Inclusion:** `+ (Keyword Length * 2)` (longer, more specific words carry more weight).
3.  **Coverage Bonus:** If a user's query matches multiple keywords for a single entry, the score is boosted significantly (+10 * coverage ratio).

**Formula:**
```javascript
Score = (KeywordLength * 2) + (ExactMatch ? 5 : 0) + (CoverageRatio * 10)
```

#### 3. Thresholding
*   If the highest score is `< 3`, the bot understands it doesn't know the answer and triggers the **Fallback Mechanism** (Suggesting the official website).

---

## System Architecture and Data Flow

Below is the logical flow of how a User Message travels through the system.

```mermaid
graph TD
    A[User Types Message] -->|Input| B(Input Pre-processing)
    B --> C{Is Query Safe?}
    C -- No --> D[Reject Message / Out of Scope]
    C -- Yes --> E[Keyword Scoring Engine]
    
    subgraph "Knowledge Base Matching"
    E --> F[Iterate Knowledge Base]
    F --> G[Calculate Score for Entry 1]
    F --> H[Calculate Score for Entry 2...]
    F --> I[Identify Highest Score]
    end
    
    I --> J{Score > Threshold 3?}
    J -- No --> K[Show Default Fallback Message]
    J -- Yes --> L[Retrieve Best Match Answer]
    
    L --> M[Generate UI Response]
    M --> N[Show Related Questions Chips]
    M --> O[Update Chat History]
```

### File Structure
*   `index.html`: The skeleton of the application.
*   `styles.css`: Handles the glassmorphism UI, themes, and animations.
*   `script.js`: The "Brain". Handles events, scoring logic, and DOM manipulation.
*   `knowledge.js`: English Knowledge Base (JSON objects).
*   `knowledge_bn.js`: Bengali Knowledge Base (JSON objects).

---

## Key Features
1.  **Smart Course Recognition:** Automatically detects course codes like `CSE103` or `MAT101` and fetches specific details.
2.  **Rich Content:** Can display images (e.g., Campus Map) and HTML content in chat bubbles.
3.  **Typing Simulation:** Mimics human typing speed for a natural feel.
4.  **Auto-Suggestions:** Suggests related questions (e.g., after asking about "Admission", it suggests asking about "Fees").

---

## Setup and Installation
Since this is a client-side application, **no installation is required!**

1.  **Clone the repository** (or download files).
2.  Open the folder.
3.  Double-click `index.html` to open it in your browser (Chrome, Edge, Firefox).
4.  That's it! The bot is ready to chat.

---
*Developed for East West University Capstone Project.*
