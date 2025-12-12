// Quiz Data - 25 Questions
const questions = [
    // Section 1: Standard Questions (1-15)
    {
        type: "Standard",
        question: "What is the difference between a job and a step in GitHub Actions?",
        options: [
            "A job is a collection of steps that run on the same runner; a step is a single task",
            "A step is a collection of jobs; a job is a single task",
            "They are the same thing",
            "A job runs on multiple runners; a step runs on one runner"
        ],
        correct: 0,
        explanation: "A job is a collection of steps that run on the same runner. Steps are individual tasks within a job that can run commands or use actions."
    },
    {
        type: "Standard",
        question: "What is a runner in GitHub Actions?",
        options: [
            "A server that runs your workflows",
            "A GitHub Actions marketplace action",
            "A workflow file",
            "A secret variable"
        ],
        correct: 0,
        explanation: "A runner is a server that runs your workflows when they're triggered. It can be GitHub-hosted or self-hosted."
    },
    {
        type: "Standard",
        question: "When do jobs run in parallel vs in sequence?",
        options: [
            "Jobs run in parallel by default unless 'needs' is specified",
            "Jobs always run in sequence",
            "Jobs always run in parallel",
            "Jobs run in sequence by default unless 'parallel' is specified"
        ],
        correct: 0,
        explanation: "Jobs run in parallel by default. Use the 'needs' keyword to specify dependencies and make jobs run in sequence."
    },
    {
        type: "Standard",
        question: "How does a matrix build work?",
        options: [
            "It runs a job multiple times with different variable values",
            "It runs multiple jobs simultaneously",
            "It caches build artifacts",
            "It deploys to multiple environments"
        ],
        correct: 0,
        explanation: "A matrix strategy allows you to run a job multiple times with different combinations of variables, like testing against multiple Node.js versions or operating systems."
    },
    {
        type: "Standard",
        question: "What does the 'needs' keyword do in a job?",
        options: [
            "Specifies that a job must complete before this job runs",
            "Specifies the runner type",
            "Specifies environment variables",
            "Specifies the workflow trigger"
        ],
        correct: 0,
        explanation: "The 'needs' keyword creates dependencies between jobs, ensuring that specified jobs complete successfully before the current job runs."
    },
    {
        type: "Standard",
        question: "What is GITHUB_TOKEN?",
        options: [
            "An automatically generated token for authenticating with GitHub API",
            "A secret you must create manually",
            "A workflow variable",
            "A runner configuration"
        ],
        correct: 0,
        explanation: "GITHUB_TOKEN is automatically created for each workflow run and provides authentication to the GitHub API. It's scoped to the repository and workflow run."
    },
    {
        type: "Standard",
        question: "How do you use secrets in a workflow?",
        options: [
            "Using ${{ secrets.SECRET_NAME }} syntax",
            "Using ${{ env.SECRET_NAME }} syntax",
            "Hardcoding them in the workflow file",
            "Using ${{ vars.SECRET_NAME }} syntax"
        ],
        correct: 0,
        explanation: "Secrets are accessed using ${{ secrets.SECRET_NAME }} syntax. They must be stored in repository or organization settings and are never exposed in logs."
    },
    {
        type: "Standard",
        question: "What is the purpose of actions/checkout?",
        options: [
            "To check out the repository code so the workflow can access it",
            "To create a new branch",
            "To commit changes",
            "To deploy code"
        ],
        correct: 0,
        explanation: "actions/checkout checks out your repository code so your workflow can access it. It's usually the first step in most workflows."
    },
    {
        type: "Standard",
        question: "What is caching and how does it help?",
        options: [
            "Storing dependencies/files to speed up subsequent workflow runs",
            "Storing workflow logs",
            "Storing secrets",
            "Storing runner configurations"
        ],
        correct: 0,
        explanation: "Caching stores dependencies or build artifacts to avoid re-downloading or rebuilding them on every workflow run, significantly reducing build times."
    },
    {
        type: "Standard",
        question: "What are composite actions?",
        options: [
            "Actions that combine multiple steps into a single reusable action",
            "Actions that run on multiple runners",
            "Actions that use matrix strategy",
            "Actions that deploy to multiple environments"
        ],
        correct: 0,
        explanation: "Composite actions combine multiple steps into a single reusable action, making workflows more maintainable and reusable."
    },
    {
        type: "Standard",
        question: "What is a reusable workflow?",
        options: [
            "A workflow that can be called from other workflows",
            "A workflow that runs automatically",
            "A workflow that uses caching",
            "A workflow that deploys code"
        ],
        correct: 0,
        explanation: "A reusable workflow is a workflow that can be called from other workflows, allowing you to share workflow logic across multiple repositories or workflows."
    },
    {
        type: "Standard",
        question: "What is the difference between GitHub-hosted and self-hosted runners?",
        options: [
            "GitHub-hosted are managed by GitHub; self-hosted are servers you manage",
            "They are the same",
            "GitHub-hosted are free; self-hosted are paid",
            "Self-hosted are faster; GitHub-hosted are slower"
        ],
        correct: 0,
        explanation: "GitHub-hosted runners are virtual machines managed by GitHub. Self-hosted runners are servers you manage yourself, giving you more control and potentially lower costs."
    },
    {
        type: "Standard",
        question: "What does 'concurrency' do in a workflow?",
        options: [
            "Controls how many workflow runs can execute simultaneously",
            "Controls the order of jobs",
            "Controls caching behavior",
            "Controls runner selection"
        ],
        correct: 0,
        explanation: "Concurrency groups allow you to control how many workflow runs can execute simultaneously, useful for preventing multiple deployments or managing resource usage."
    },
    {
        type: "Standard",
        question: "What are workflow permissions used for?",
        options: [
            "To control what the GITHUB_TOKEN can access",
            "To control who can trigger workflows",
            "To control runner access",
            "To control secret access"
        ],
        correct: 0,
        explanation: "Workflow permissions control what the GITHUB_TOKEN can access, following the principle of least privilege for security."
    },
    {
        type: "Standard",
        question: "What is workflow_dispatch?",
        options: [
            "A trigger that allows manual workflow execution",
            "A job that dispatches other workflows",
            "A step that sends notifications",
            "A runner configuration"
        ],
        correct: 0,
        explanation: "workflow_dispatch allows you to manually trigger a workflow from the GitHub Actions UI, and can accept inputs for customization."
    },

    // Section 2: Scenario-Based YAML Questions (16-20)
    {
        type: "Scenario",
        question: "You want a workflow that runs tests only when a pull request is opened or updated. Which YAML is correct?",
        options: [
            `on:
  pull_request:
    types: [opened, synchronize]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test`,
            `on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm test`,
            `trigger: ["pull_request"]
jobs:
  test:
    steps:
      - run: npm test`
        ],
        correct: 0,
        explanation: "Option A correctly uses 'on: pull_request' with 'types: [opened, synchronize]' to trigger on PR open and updates. It also includes checkout action."
    },
    {
        type: "Scenario",
        question: "You want to build and deploy only when code is pushed to the main branch. Which YAML is correct?",
        options: [
            `on:
  push:
    branches:
      - main
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm run build
      - run: npm run deploy`,
            `on: push
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - run: npm run deploy`,
            `on:
  workflow_dispatch:
    branches:
      - main
jobs:
  deploy:
    steps:
      - run: npm run deploy`
        ],
        correct: 0,
        explanation: "Option A correctly uses 'on: push' with 'branches: [main]' to trigger only on pushes to main branch, and includes proper checkout and build steps."
    },
    {
        type: "Scenario",
        question: "You want to test your Node.js app against versions 16, 18, and 20. Which YAML uses matrix strategy correctly?",
        options: [
            `jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [16, 18, 20]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
      - run: npm test`,
            `jobs:
  test:
    runs-on: ubuntu-latest
    matrix:
      node-version: [16, 18, 20]
    steps:
      - run: npm test`,
            `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm test --versions=16,18,20`
        ],
        correct: 0,
        explanation: "Option A correctly uses 'strategy.matrix' to define the matrix, and references it with \${{ matrix.node-version }} in the setup-node action."
    },
    {
        type: "Scenario",
        question: "You want to cache npm dependencies to speed up builds. Which YAML correctly implements caching?",
        options: [
            `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - uses: actions/cache@v3
        with:
          path: ~/.npm
          key: \${{ runner.os }}-node-\${{ hashFiles('**/package-lock.json') }}
      - run: npm ci`,
            `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: npm cache install`,
            `jobs:
  build:
    runs-on: ubuntu-latest
    cache: npm
    steps:
      - run: npm install`
        ],
        correct: 0,
        explanation: "Option A correctly uses actions/cache@v3 with a proper cache key based on package-lock.json hash, and uses npm ci for faster, reliable installs."
    },
    {
        type: "Scenario",
        question: "You want to upload build artifacts and download them in another job. Which YAML is correct?",
        options: [
            `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm run build
      - uses: actions/upload-artifact@v3
        with:
          name: dist
          path: dist/
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v3
        with:
          name: dist
      - run: echo "Deploying..."`,
            `jobs:
  build:
    steps:
      - run: npm run build
  deploy:
    steps:
      - run: cp dist/ .`,
            `jobs:
  build:
    steps:
      - run: npm run build > dist.zip
  deploy:
    steps:
      - run: unzip dist.zip`
        ],
        correct: 0,
        explanation: "Option A correctly uses actions/upload-artifact@v3 to upload artifacts, and actions/download-artifact@v3 in a dependent job to download them."
    },

    // Section 3: Best Practices (21-25)
    {
        type: "Best Practice",
        question: "Why is checking in secrets to your repository not allowed?",
        options: [
            "Secrets become visible in commit history and can be accessed by anyone with repository access",
            "Secrets slow down workflow execution",
            "Secrets cause merge conflicts",
            "Secrets are not supported in GitHub Actions"
        ],
        correct: 0,
        explanation: "Secrets checked into repositories become part of the commit history and are visible to anyone with access. They should always be stored in GitHub Secrets settings."
    },
    {
        type: "Best Practice",
        question: "Why should you pin actions to a specific version (e.g., actions/checkout@v4)?",
        options: [
            "To ensure consistent behavior and avoid breaking changes from action updates",
            "To make workflows run faster",
            "To reduce workflow file size",
            "To enable caching"
        ],
        correct: 0,
        explanation: "Pinning to a specific version (major version like @v4 or commit SHA) ensures your workflows don't break when actions are updated with breaking changes."
    },
    {
        type: "Best Practice",
        question: "What is least privilege access for permissions?",
        options: [
            "Granting only the minimum permissions necessary for the workflow to function",
            "Granting all permissions to all workflows",
            "Granting permissions only to administrators",
            "Not using permissions at all"
        ],
        correct: 0,
        explanation: "Least privilege means granting only the minimum permissions needed, reducing security risk if the GITHUB_TOKEN is compromised."
    },
    {
        type: "Best Practice",
        question: "When should you use reusable workflows?",
        options: [
            "When you have common workflow logic that needs to be shared across multiple repositories or workflows",
            "Always, for every workflow",
            "Only for deployment workflows",
            "Never, they are deprecated"
        ],
        correct: 0,
        explanation: "Reusable workflows are ideal for sharing common CI/CD patterns across repositories, reducing duplication and improving maintainability."
    },
    {
        type: "Best Practice",
        question: "Should you use self-hosted runners for CI or heavy workloads?",
        options: [
            "Yes, self-hosted runners can be more cost-effective for heavy workloads and provide more control",
            "No, always use GitHub-hosted runners",
            "Only for small projects",
            "Self-hosted runners are not supported"
        ],
        correct: 0,
        explanation: "Self-hosted runners are beneficial for heavy workloads, cost savings at scale, and when you need specific hardware or software configurations."
    }
];

// Quiz State
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let attempts = 0;
let questionAttempts = {}; // Track attempts per question

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

// Dog ASCII Art
const dogArt = `
    / \\__
   (    @\\___
    /         O
   /   (_____/
  /_____/   U
`;

// Initialize Quiz
startBtn.addEventListener('click', startQuiz);
submitBtn.addEventListener('click', submitAnswer);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    attempts = 0;
    questionAttempts = {};
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    const questionNumber = document.getElementById('question-number');
    const questionType = document.getElementById('question-type');
    const questionText = document.getElementById('question-text');
    const questionContent = document.getElementById('question-content');
    const progressFill = document.getElementById('progress-fill');
    const answerFeedback = document.getElementById('answer-feedback');
    
    // Update progress
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    
    questionNumber.textContent = currentQuestion + 1;
    questionType.textContent = q.type;
    questionText.textContent = q.question;
    
    // Clear previous content
    questionContent.innerHTML = '';
    answerFeedback.classList.add('hidden');
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    
    // Create options
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    q.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.dataset.index = index;
        
        if (q.type === 'Scenario') {
            const codeBlock = document.createElement('div');
            codeBlock.className = 'code-block';
            codeBlock.textContent = option;
            optionDiv.appendChild(codeBlock);
            optionDiv.appendChild(document.createTextNode(`Option ${String.fromCharCode(65 + index)}`));
        } else {
            optionDiv.textContent = option;
        }
        
        optionDiv.addEventListener('click', () => selectOption(index, optionDiv));
        optionsDiv.appendChild(optionDiv);
    });
    
    questionContent.appendChild(optionsDiv);
    
    // Reset button states
    submitBtn.disabled = true;
}

function selectOption(index, element) {
    // Remove previous selections
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Mark selected
    element.classList.add('selected');
    submitBtn.disabled = false;
}

function submitAnswer() {
    const selectedOption = document.querySelector('.option.selected');
    if (!selectedOption) return;
    
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const q = questions[currentQuestion];
    const isCorrect = selectedIndex === q.correct;
    
    // Track attempt
    const questionKey = currentQuestion;
    if (!questionAttempts[questionKey]) {
        questionAttempts[questionKey] = 0;
    }
    questionAttempts[questionKey]++;
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.add('disabled');
        opt.style.pointerEvents = 'none';
    });
    
    // Mark correct/incorrect
    selectedOption.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) {
        const correctOption = document.querySelector(`.option[data-index="${q.correct}"]`);
        correctOption.classList.add('correct');
    }
    
    // Show feedback
    const answerFeedback = document.getElementById('answer-feedback');
    answerFeedback.classList.remove('hidden');
    
    if (isCorrect) {
        answerFeedback.className = 'feedback correct';
        answerFeedback.innerHTML = `<strong>✓ Correct!</strong><br>${q.explanation}`;
        score++;
        userAnswers.push({ question: currentQuestion, answer: selectedIndex, correct: true, attempt: questionAttempts[questionKey] });
    } else {
        answerFeedback.className = 'feedback incorrect';
        const attemptMsg = questionAttempts[questionKey] === 1 ? 'Try again!' : '';
        answerFeedback.innerHTML = `<strong>✗ Wrong</strong> ${attemptMsg}<br>${q.explanation}`;
        userAnswers.push({ question: currentQuestion, answer: selectedIndex, correct: false, attempt: questionAttempts[questionKey] });
    }
    
    // Show next button
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    
    // If wrong and first attempt, allow retry
    if (!isCorrect && questionAttempts[questionKey] === 1) {
        nextBtn.textContent = 'Try Again';
        nextBtn.onclick = () => {
            // Reset question state
            showQuestion();
        };
    } else {
        nextBtn.textContent = currentQuestion === questions.length - 1 ? 'View Results' : 'Next Question';
        nextBtn.onclick = nextQuestion;
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');
    
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;
    
    const resultsTitle = document.getElementById('results-title');
    const resultsContent = document.getElementById('results-content');
    const dogMessage = document.getElementById('dog-message');
    const dogArtElement = document.getElementById('dog-art');
    const congratsMessage = document.getElementById('congrats-message');
    const scoreDetails = document.getElementById('score-details');
    
    resultsTitle.textContent = passed ? '🎉 Congratulations!' : 'Quiz Complete';
    
    // Score display
    const scoreDisplay = document.createElement('div');
    scoreDisplay.className = `score-display ${passed ? 'passed' : 'failed'}`;
    scoreDisplay.textContent = `${score}/${questions.length} (${percentage}%)`;
    resultsContent.innerHTML = '';
    resultsContent.appendChild(scoreDisplay);
    
    // Check if user had second attempts
    const hasSecondAttempts = Object.values(questionAttempts).some(attempts => attempts > 1);
    const totalAttempts = Object.values(questionAttempts).reduce((sum, attempts) => sum + attempts, 0);
    
    // Show dog message
    if (passed) {
        dogMessage.classList.remove('hidden');
        dogArtElement.textContent = dogArt;
        congratsMessage.textContent = 'Congratulations! You earned a task 🎁';
    } else if (hasSecondAttempts) {
        // User tried hard (made second attempts on questions)
        dogMessage.classList.remove('hidden');
        dogArtElement.textContent = dogArt;
        congratsMessage.textContent = 'You have tried, that is important! Here you got a task for your effort 💪';
    }
    
    // Score breakdown
    const standardCorrect = userAnswers.filter(a => questions[a.question].type === 'Standard' && a.correct).length;
    const scenarioCorrect = userAnswers.filter(a => questions[a.question].type === 'Scenario' && a.correct).length;
    const bestPracticeCorrect = userAnswers.filter(a => questions[a.question].type === 'Best Practice' && a.correct).length;
    
    scoreDetails.innerHTML = `
        <div class="score-item">
            <div class="label">Standard Questions</div>
            <div class="value">${standardCorrect}/15</div>
        </div>
        <div class="score-item">
            <div class="label">Scenario Questions</div>
            <div class="value">${scenarioCorrect}/5</div>
        </div>
        <div class="score-item">
            <div class="label">Best Practice</div>
            <div class="value">${bestPracticeCorrect}/5</div>
        </div>
        <div class="score-item">
            <div class="label">Total Attempts</div>
            <div class="value">${totalAttempts}</div>
        </div>
    `;
}

function resetQuiz() {
    resultsScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    attempts = 0;
    questionAttempts = {};
}

