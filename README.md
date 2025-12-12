# GitHub Actions Quiz - Intermediate Level (React)

A clean, interactive React quiz application to test your knowledge of GitHub Actions with 25 intermediate-level questions.

## ✨ Features

- ✅ **25 comprehensive questions** covering:
  - 15 Standard questions (Actions, Jobs, Steps, Runners, etc.)
  - 5 Scenario-based questions (YAML code selection)
  - 5 Best practice questions (Security, maintainability, performance)
- 🔀 **Shuffled answers** - Options are randomized for each quiz attempt
- 📊 **Real-time progress tracking** with visual progress bar
- 🎯 **70% pass threshold** (18/25 correct)
- 🐕 **Fun success messages** with dog ASCII art
- 🔄 **Retry mechanism** - One retry per question for incorrect answers
- 📈 **Detailed score breakdown** by category
- 📝 **Answer review section** - View all questions with correct answers and explanations
- 🎨 **Modern React UI** with smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 🎮 How to Use

1. **Start the quiz**: Click "Start Quiz" to begin
2. **Answer questions**: 
   - Select an option by clicking on it
   - Click "Submit Answer" to check your answer
   - If incorrect, you can "Try Again" (one retry per question)
   - Click "Next Question" to proceed
3. **View Results**:
   - After completing all 25 questions, view your results
   - If you score 70% or higher, you'll see a congratulatory message with a dog! 🎁
   - If you tried hard (multiple retries), you'll get an encouragement message 💪
   - See your score breakdown by question category
   - Click "Show All Answers" to review all questions with correct answers

## 📊 Scoring System

- **Passing Score**: 70% (18 out of 25 questions correct)
- **Success Message**: "Congratulations! You earned a task 🎁"
- **Effort Message**: If you made second attempts, "You have tried, that is important! Here you got a task for your effort 💪"

## 🎯 Key Improvements

- ✅ **Answer Shuffling**: Options are randomized for each quiz attempt
- ✅ **Clean State Management**: Previous question feedback is cleared when moving to next question
- ✅ **Answer Review**: Complete review section showing all questions, your answers, correct answers, and explanations
- ✅ **Better UX**: Smooth transitions, auto-advance on correct answers, clear visual feedback

## 📁 Project Structure

```
github-actions-quiz/
├── src/
│   ├── components/
│   │   ├── StartScreen.jsx
│   │   ├── QuizScreen.jsx
│   │   ├── ResultsScreen.jsx
│   │   └── *.css (component styles)
│   ├── data/
│   │   └── questions.js (all quiz questions)
│   ├── App.jsx (main app component)
│   ├── App.css
│   ├── main.jsx (entry point)
│   └── index.css (global styles)
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🧪 Topics Covered

- Actions vs Jobs vs Steps
- Workflow syntax and triggers
- Understanding runners (GitHub-hosted vs Self-hosted)
- Matrix strategy
- Artifacts and caching
- Secrets and environment variables
- Reusable workflows
- Composite actions
- Concurrency and permissions
- Deployment to environments
- Workflow dispatch inputs
- Best practices and security

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features

## 📝 License

ISC

---

**Good luck with your GitHub Actions quiz! 🚀**
