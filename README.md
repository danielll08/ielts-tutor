# IELTS Tutor - Computer-Delivered IELTS Simulation & AI Examiner

A state-of-the-art IELTS preparation and assessment platform simulating the official Computer-Delivered IELTS (CD-IELTS) testing environment. Powered by Anthropic's **Claude Sonnet 5.5** with **Adaptive Thinking (Effort: xhigh)** for rigorous, examiner-standard evaluation.

---

## 🌟 Key Features

### 1. Authentic Computer-Delivered IELTS (CD-IELTS) Environment
- **Dedicated Exam Hall**: Full-screen, distraction-free testing chamber matching the official IDP & British Council test screen layout (`#0c2340` header, top candidate/timer bar, bottom Question Navigator).
- **Flexible Practice Modes**: Choose between **Timed Official Exam** (strict countdown) and **Untimed Practice** mode.
- **Passage Text Highlighter**: Select any word or sentence in reading passages to highlight in yellow, with quick click-to-remove functionality.
- **In-line Oxford & Cambridge Dictionary**: Select any English word to view official Oxford and Cambridge definitions without translations.

### 2. Comprehensive Reading Module
- **6 Authentic Cambridge Academic Reading Tests**: Covering full 3-passage sections with authentic question types (True/False/Not Given, Multiple Choice, Summary Completion, Sentence Matching).
- **Instant Band Scoring**: Raw score to official 9.0 IELTS band conversion with comprehensive answer keys and explanations.
- **Interactive Question Navigation**: Jump to any question, view attempted vs. unattempted counters, and review before submission.

### 3. Writing Module & Official Examiner Evaluation
- **Task 1 & Task 2 Catalog**: Extensive library of Academic and General Training prompts.
- **AI Examiner Powered by Claude Sonnet 5.5 (xhigh)**:
  - **Task Achievement / Task Response**: Depth of argument, key features overview, question coverage.
  - **Coherence & Cohesion**: Paragraph sequencing, referencing, linking devices.
  - **Lexical Resource**: Precision, natural collocation, academic vocabulary range.
  - **Grammatical Range & Accuracy**: Complex sentence distribution, punctuation, error frequency.
- **Line-by-Line Error Diagnosis**: Side-by-side comparison of original sentences and corrected versions with linguistic rationales.
- **Band 8.5+ Model Rewrite**: Complete academic rewrite of your essay preserving your core arguments.
- **Robust JSON Truncation Recovery**: Stack-based recovery ensuring flawless evaluation rendering even during deep chain-of-thought analysis.

### 4. Submission & Progress History
- Local persistent storage keeping track of past test sessions, band scores, and examiner feedback.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed.
- (Optional) Anthropic Claude API Key for AI evaluation.

### Installation

```bash
# Clone the repository
git clone https://github.com/danielll08/ielts-tutor.git
cd ielts-tutor

# Install dependencies
npm install
```

### Environment Configuration

Create a `.env.local` file in the root directory:
```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```
*(Alternatively, enter your API Key directly in the web UI settings modal; keys are securely stored in your local browser storage).*

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 14 (App Router)
- **Styling**: Tailwind CSS & Lucide Icons
- **AI Engine**: Anthropic Claude 3.5 Sonnet / Claude Sonnet 5.5 with adaptive thinking
- **Language**: TypeScript (Strict typing)
