import './StartScreen.css'

function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <div className="card welcome-card">
        <h2>Welcome to the GitHub Actions Quiz!</h2>
        <p>Test your knowledge with 25 intermediate-level questions covering:</p>
        <ul>
          <li>Actions, Jobs, and Steps</li>
          <li>Workflow syntax and triggers</li>
          <li>Runners and matrix strategy</li>
          <li>Artifacts, caching, and secrets</li>
          <li>Best practices and security</li>
        </ul>
        <p className="pass-info">Passing score: <strong>70%</strong> (18/25 correct)</p>
        <button className="btn btn-primary" onClick={onStart}>
          Start Quiz
        </button>
      </div>
    </div>
  )
}

export default StartScreen

