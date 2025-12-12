import { useState, useEffect } from 'react'
import { prepareQuestions } from './data/questions'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import ResultsScreen from './components/ResultsScreen'
import './App.css'

function App() {
  const [screen, setScreen] = useState('start') // start, quiz, results
  const [preparedQuestions, setPreparedQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswers, setUserAnswers] = useState([])
  const [questionAttempts, setQuestionAttempts] = useState({})
  const [selectedOption, setSelectedOption] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  useEffect(() => {
    // Prepare questions with shuffled options when app starts
    const shuffled = prepareQuestions()
    setPreparedQuestions(shuffled)
  }, [])

  const startQuiz = () => {
    // Re-shuffle questions for a fresh start
    const shuffled = prepareQuestions()
    setPreparedQuestions(shuffled)
    setCurrentQuestion(0)
    setUserAnswers([])
    setQuestionAttempts({})
    setSelectedOption(null)
    setShowFeedback(false)
    setScreen('quiz')
  }

  const selectOption = (index) => {
    if (showFeedback) return // Don't allow selection after feedback is shown
    setSelectedOption(index)
  }

  const submitAnswer = () => {
    if (selectedOption === null) return

    const q = preparedQuestions[currentQuestion]
    if (!q) return // Safety check
    
    const correct = selectedOption === q.correct
    
    // Track attempt
    const questionId = q.id
    const attempts = (questionAttempts[questionId] || 0) + 1
    setQuestionAttempts(prev => ({ ...prev, [questionId]: attempts }))

    setIsCorrect(correct)
    setShowFeedback(true)

    // Update or add answer for this question
    setUserAnswers(prev => {
      // Remove any existing answer for this question
      const filtered = prev.filter(a => a.questionId !== questionId)
      // Add the new answer
      return [...filtered, {
        questionId: questionId,
        questionIndex: currentQuestion,
        answer: selectedOption,
        correct: correct,
        attempt: attempts
      }]
    })
  }

  const nextQuestion = () => {
    // Only allow moving to next if feedback is shown (answer was submitted)
    if (!showFeedback) return
    
    if (currentQuestion < preparedQuestions.length - 1) {
      // Clear feedback and selection when moving to next question
      setShowFeedback(false)
      setSelectedOption(null)
      setIsCorrect(false)
      setCurrentQuestion(prev => prev + 1)
    } else {
      // Move to results screen
      setScreen('results')
    }
  }

  const tryAgain = () => {
    // Reset current question state for retry
    setShowFeedback(false)
    setSelectedOption(null)
    setIsCorrect(false)
  }

  const resetQuiz = () => {
    setScreen('start')
    setCurrentQuestion(0)
    setUserAnswers([])
    setQuestionAttempts({})
    setSelectedOption(null)
    setShowFeedback(false)
  }

  const score = userAnswers.filter(a => a.correct).length
  const percentage = preparedQuestions.length > 0 
    ? Math.round((score / preparedQuestions.length) * 100) 
    : 0

  return (
    <div className="app">
      <header>
        <h1>📘 GitHub Actions Interview Quiz</h1>
        <p className="subtitle">Intermediate Level - 25 Questions</p>
      </header>

      {screen === 'start' && <StartScreen onStart={startQuiz} />}
      
      {screen === 'quiz' && preparedQuestions.length > 0 && preparedQuestions[currentQuestion] && (
        <QuizScreen
          question={preparedQuestions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={preparedQuestions.length}
          selectedOption={selectedOption}
          showFeedback={showFeedback}
          isCorrect={isCorrect}
          attempts={questionAttempts[preparedQuestions[currentQuestion]?.id] || 0}
          onSelectOption={selectOption}
          onSubmit={submitAnswer}
          onNext={nextQuestion}
          onTryAgain={tryAgain}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          score={score}
          total={preparedQuestions.length}
          percentage={percentage}
          userAnswers={userAnswers}
          questions={preparedQuestions}
          questionAttempts={questionAttempts}
          onRestart={resetQuiz}
        />
      )}
    </div>
  )
}

export default App

