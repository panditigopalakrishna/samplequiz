import './QuizScreen.css'

function QuizScreen({
  question,
  questionNumber,
  totalQuestions,
  selectedOption,
  showFeedback,
  isCorrect,
  attempts,
  onSelectOption,
  onSubmit,
  onNext,
  onTryAgain
}) {
  const progress = (questionNumber / totalQuestions) * 100

  if (!question) return null

  return (
    <div className="quiz-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="question-counter">
        <span>{questionNumber}</span> / {totalQuestions}
      </div>
      <div className="card question-card">
        <div className="question-type">{question.type}</div>
        <h2>{question.question}</h2>
        <div className="question-content">
          <div className="options">
            {question.options.map((option, index) => {
              let optionClass = 'option'
              if (showFeedback) {
                if (index === question.correct) {
                  optionClass += ' correct'
                } else if (index === selectedOption && !isCorrect) {
                  optionClass += ' incorrect'
                }
                optionClass += ' disabled'
              } else if (index === selectedOption) {
                optionClass += ' selected'
              }

              return (
                <div
                  key={index}
                  className={optionClass}
                  onClick={() => !showFeedback && onSelectOption(index)}
                >
                  {question.type === 'Scenario' ? (
                    <>
                      <div className="code-block">{option}</div>
                      <div className="option-label">Option {String.fromCharCode(65 + index)}</div>
                    </>
                  ) : (
                    option
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {showFeedback && (
          <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            <strong>{isCorrect ? '✓ Correct!' : '✗ Wrong'}</strong>
            {!isCorrect && attempts === 1 && <span> Try again!</span>}
            <div className="explanation">{question.explanation}</div>
          </div>
        )}

        <div className="button-group">
          {!showFeedback ? (
            <button
              className="btn btn-primary"
              onClick={onSubmit}
              disabled={selectedOption === null}
            >
              Submit Answer
            </button>
          ) : (
            <>
              {!isCorrect && attempts === 1 ? (
                <button className="btn btn-primary" onClick={onTryAgain}>
                  Try Again
                </button>
              ) : (
                <button className="btn btn-primary" onClick={onNext}>
                  {questionNumber === totalQuestions ? 'View Results' : 'Next Question'}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default QuizScreen

