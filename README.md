# IELTS Tutor - Computer-Delivered IELTS Simulation & AI Examiner

A state-of-the-art IELTS preparation and assessment platform simulating the official Computer-Delivered IELTS (CD-IELTS) testing environment. AI feedback uses an OpenAI-compatible server-side provider, with separate fast and high-quality model routing.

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

### 3. Writing Module & AI Feedback
- **Task 1 & Task 2 Catalog**: Extensive library of Academic and General Training prompts.
- **Band 0–9 rubric**: The AI uses task-specific Task Achievement or Task Response descriptors and shared descriptors for Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy. The rubric summarises the [IELTS Writing band descriptors](https://ielts.org/cdn/Guides/ielts-writing-band-descriptors.pdf).
- **Task band estimate**: The API weights the four criterion scores equally and rounds their mean to the nearest half band. It reports the word count against the task minimum. Feedback explains how the evidence supports each criterion score and what limits the next band.
- **Corrections and model rewrite**: Corrections and highlights use excerpts from the submitted answer. The rewrite illustrates improvements in the appropriate task format.
- **Grammar and vocabulary feedback**: Structured Vietnamese explanations, clickable exact-span corrections, and vocabulary upgrades. Repeated requests are served from a bounded in-memory cache.

### 4. Submission & Progress History
- Local persistent storage keeping track of past test sessions, band scores, and examiner feedback.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed.
- A provider endpoint and API key that support the OpenAI Chat Completions API.

### Installation

```bash
# Clone the repository
git clone https://github.com/danielll08/ielts-tutor.git
cd ielts-tutor

# Install dependencies
npm install
```

### Environment Configuration

Copy `.env.local.example` to `.env.local` in the project root and set:
```env
LLM_API_KEY=your_provider_api_key
LLM_BASE_URL=https://api.openai.com/v1
MODEL_FAST=gpt-4o-mini
MODEL_SMART=gpt-4o
```

The provider key is used only by server routes. Never expose it through a `NEXT_PUBLIC_` variable or enter it in the browser. For another OpenAI-compatible provider, change the base URL and model names; for example, use the provider's compatible endpoint for DeepSeek, OpenRouter, Gemini, or a local Ollama server. Restart the development server after changing environment variables.

Example compatible endpoints (choose model IDs supported by that provider):
- Gemini: `https://generativelanguage.googleapis.com/v1beta/openai/`
- DeepSeek: `https://api.deepseek.com/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- Ollama: `http://localhost:11434/v1` (a local placeholder value such as `ollama` can be used for `LLM_API_KEY`)

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 14 (App Router)
- **Styling**: Tailwind CSS & Lucide Icons
- **AI Engine**: OpenAI-compatible Chat Completions API (fast/smart models configured via environment)
- **Language**: TypeScript (Strict typing)

---

## 📚 Content pipeline

New forecast-style Reading passages are researched, authored and validated
through a documented monthly pipeline — see
[docs/content-forecast.md](docs/content-forecast.md) for the topic research and
the exact scheduled-automation prompt, and
[scripts/new-passage-checklist.md](scripts/new-passage-checklist.md) for the
per-passage checklist. All passage and topic data must pass the content
validator before landing:

```bash
npm run validate:content
```
