// DOM ELEMENT
const startScreen = document.getElementById('start-screen')
const quizScreen = document.getElementById('quiz-screen')
const resultScreen = document.getElementById('result-screen')
const startButton = document.getElementById('start-btn')
const questionText = document.getElementById('question-text')
const answerContainer = document.getElementById('answers-container')
const currentQuestionSpan = document.getElementById('current-question')
const totalQuestionsSpan = document.getElementById('total-questions')
const scoreSpan = document.getElementById('score')
const finalScoreSpan = document.getElementById('final-score')
const maxScoreSpan = document.getElementById('max-score')
const resultMessage = document.getElementById('result-message')
const restartButton = document.getElementById('restart-btn')
const progressBar = document.getElementById('progress')

const quizQuestions = [
    {
        question: 'which planet is known as the Red Planet',
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ]
    },
    {
        question: 'Who was the first human to travel into space?',
        answers: [
            { text: "Yuri Gagarin", correct: true },
            { text: "Neil Armstrong", correct: false },
            { text: "Buzz Aldrin", correct: false },
            { text: "Alan Shepard", correct: false },
        ]
    },
    {
        question: 'What type of galaxy is the Milky Way?',
        answers: [
            { text: "Elliptical", correct: false },
            { text: "Irregular", correct: false },
            { text: "Ring", correct: false },
            { text: "Spiral", correct: true },
        ]
    },
    {
        question: 'Which layer of the Sun is visible during a solar eclipse?',
        answers: [
            { text: "Core", correct: false },
            { text: "Corona", correct: true },
            { text: "Photosphere", correct: false },
            { text: "Radiative Zone", correct: false },
        ]
    },
    {
        question: 'Which planet has a day longer than its year?',
        answers: [
            { text: "Mercury", correct: false },
            { text: "Mars", correct: false },
            { text: "Venus", correct: true },
            { text: "Uranus", correct: false },
        ]
    },
]

//QUIZ STATE VARIABLES
let currentQuestionIndex = 0
let score = 0
let answersDisabled = false

totalQuestionsSpan.textContent = quizQuestions.length
maxScoreSpan.textContent = quizQuestions.length

//EVENT LISTENERS
startButton.addEventListener('click', startQuiz)
restartButton.addEventListener('click', restartQuiz)

function startQuiz() {
    currentQuestionIndex = 0
    scoreSpan.textContent = 0

    startScreen.classList.remove("active")
    quizScreen.classList.add('active')

    showQuestion()
}

function showQuestion() {
    //reset state
    answersDisabled = false

    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100
    progressBar.style.width = progressPercent + "%"
    questionText.textContent = currentQuestion.question

    // todo:explain this in a second
    answerContainer.innerHTML = ""
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")

        button.dataset.correct = answer.correct
        button.addEventListener('click', selectAnswer)
        answerContainer.appendChild(button)
    })
}

function selectAnswer(event) {
    // check
    if (answersDisabled) return
    answersDisabled = true
    const selectedButton = event.target
    const isCorrect = selectedButton.dataset.correct === 'true'

    Array.from(answerContainer.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct')
        } else {
            button.classList.add("incorrect")
        }
    })

    if (isCorrect) {
        score++
        scoreSpan.textContent = score
    }

    setTimeout(() => {
        currentQuestionIndex++
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResult()
        }
    }, 1000)
}

function showResult() {
    quizScreen.classList.remove('active')
    resultScreen.classList.add('active')

    finalScoreSpan.textContent = score
    const percentage = (score / quizQuestions.length) * 100

    if(percentage === 100){
        resultMessage.textContent = "Perfect you're a genius!"
    }else if(percentage>=80){
        resultMessage.textContent = "Great job! you know your stuff!"
    }else if (percentage>=60){
        resultMessage.textContent = "Good effort! keep learning!" 
    }else if (percentage>=40){
        resultMessage.textContent = "Not bad! try again to improve!" 
    }else{
        resultMessage.textContent = "Keep studying! You'll get better!"
    }
}

function restartQuiz() {
    resultScreen.classList.remove('active')
    startQuiz()
}