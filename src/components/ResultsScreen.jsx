import { useState } from 'react'
import './ResultsScreen.css'

const dogArt = `    / \\__
   (    @\\___
    /         O
   /   (_____/
  /_____/   U`

function ResultsScreen({ score, total, percentage, userAnswers, questions, questionAttempts, onRestart }) {
  const [showAnswers, setShowAnswers] = useState(false)
  const passed = percentage >= 70
  const hasSecondAttempts = Object.values(questionAttempts).some(attempts => attempts > 1)
  
  // Ensure we have answers for all questions (fill missing ones)
  const allAnswers = questions.map((q, index) => {
    const userAnswer = userAnswers.find(a => a.questionId === q.id)
    return userAnswer || {
      questionId: q.id,
      questionIndex: index,
      answer: null,
      correct: false,
      attempt: 0
    }
  })

  const standardCorrect = allAnswers.filter(a => {
    const q = questions.find(q => q.id === a.questionId)
    return q?.type === 'Standard' && a.correct
  }).length

  const scenarioCorrect = allAnswers.filter(a => {
    const q = questions.find(q => q.id === a.questionId)
    return q?.type === 'Scenario' && a.correct
  }).length

  const bestPracticeCorrect = allAnswers.filter(a => {
    const q = questions.find(q => q.id === a.questionId)
    return q?.type === 'Best Practice' && a.correct
  }).length

  const totalAttempts = Object.values(questionAttempts).reduce((sum, attempts) => sum + attempts, 0)

  return (
    <div className="results-screen">
      <div className="card results-card">
        <h2>{passed ? '🎉 Congratulations!' : 'Quiz Complete'}</h2>
        
        <div className={`score-display ${passed ? 'passed' : 'failed'}`}>
          {score}/{total} ({percentage}%)
        </div>

        <div className="dog-message">
          <div className="dog-container">
            <pre className="dog-art">{dogArt}</pre>
            <div className="message-bubble">
              <p>
                {passed
                  ? 'Congratulations! You earned a task 🎁'
                  : hasSecondAttempts
                  ? 'You have tried, that is important! Here you got a task for your effort 💪'
                  : 'Thank you for completing the quiz! Keep learning! 📚'}
              </p>
            </div>
          </div>
        </div>

        <div className="score-breakdown">
          <h3>Score Breakdown</h3>
          <div className="score-details">
            <div className="score-item">
              <div className="label">Standard Questions</div>
              <div className="value">{standardCorrect}/15</div>
            </div>
            <div className="score-item">
              <div className="label">Scenario Questions</div>
              <div className="value">{scenarioCorrect}/5</div>
            </div>
            <div className="score-item">
              <div className="label">Best Practice</div>
              <div className="value">{bestPracticeCorrect}/5</div>
            </div>
            <div className="score-item">
              <div className="label">Total Attempts</div>
              <div className="value">{totalAttempts}</div>
            </div>
          </div>
        </div>

        <div className="answers-section">
          <button
            className="btn btn-secondary"
            onClick={() => setShowAnswers(!showAnswers)}
          >
            {showAnswers ? 'Hide' : 'Show'} All Answers
          </button>

          {showAnswers && (
            <div className="answers-list">
              <h3>Answer Review</h3>
              {questions.map((q, index) => {
                if (!q) return null
                const userAnswer = allAnswers.find(a => a.questionId === q.id)
                const isCorrect = userAnswer?.correct || false
                const userSelected = userAnswer?.answer
                const attempts = questionAttempts[q.id] || 0
                const wasAnswered = userAnswer && userAnswer.answer !== null

                return (
                  <div key={q.id} className={`answer-item ${isCorrect ? 'correct' : wasAnswered ? 'incorrect' : 'unanswered'}`}>
                    <div className="answer-header">
                      <span className="answer-number">Q{index + 1}</span>
                      <span className={`answer-status ${isCorrect ? 'correct' : wasAnswered ? 'incorrect' : 'unanswered'}`}>
                        {isCorrect ? '✓ Correct' : wasAnswered ? '✗ Wrong' : '○ Not Answered'}
                      </span>
                      {attempts > 1 && <span className="attempt-badge">Attempts: {attempts}</span>}
                    </div>
                    <div className="answer-question">{q.question}</div>
                    <div className="answer-options">
                      {q.options.map((option, optIndex) => {
                        let optionClass = 'answer-option'
                        if (optIndex === q.correct) {
                          optionClass += ' correct-answer'
                        }
                        if (optIndex === userSelected) {
                          optionClass += ' user-answer'
                        }

                        return (
                          <div key={optIndex} className={optionClass}>
                            <span className="option-marker">
                              {optIndex === q.correct && '✓ '}
                              {optIndex === userSelected && optIndex !== q.correct && '✗ '}
                              {String.fromCharCode(65 + optIndex)}.
                            </span>
                            {q.type === 'Scenario' ? (
                              <div className="code-block">{option}</div>
                            ) : (
                              <span>{option}</span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    <div className="answer-explanation">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <button className="btn btn-primary" onClick={onRestart}>
          Take Quiz Again
        </button>
      </div>
    </div>
  )
}

export default ResultsScreen

