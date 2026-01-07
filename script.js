const questions = [
    {
        question: "Quem é considerado o Rei do Futebol?",
        answers:[
            {id: 1, text: "Pelé", correct:true},
            {id: 2, text: "Lionel Messi", correct:false},
            {id: 3, text: "Ernesto Montietro", correct:false},
            {id: 4, text: "David Beckham", correct:false},
        ]
    },
    {
        question: "Qual é o maior oceano do mundo?",
        answers:[
            {id: 1, text: "Pacífico", correct:true},
            {id: 2, text: "Ártico", correct:false},
            {id: 3, text: "Indico", correct:false},
            {id: 4, text: "Atlantico", correct:false},
        ]
    },
    {
        question: "quanto é 5 x 2?",
        answers:[
            {id: 1, text: "8", correct:false},
            {id: 2, text: "7", correct:false},
            {id: 3, text: "12", correct:false},
            {id: 4, text: "10", correct:true},
        ]
    },
    {
        question: "Quem é o criador deste Teste?",
        answers:[
            {id: 1, text: "Juliana Paes", correct:false},
            {id: 2, text: "Derick Lappentino", correct:false},
            {id: 3, text: "Henrique Lozano", correct:false},
            {id: 4, text: "Matheus Carvalho", correct:true},
        ]
    },
]

const questionElement = document.getElementById("question");

const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score: 0;
    nextButton.innerHTML = "Proximo";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild)
    }
}
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function selectAnswer(e) {
    answers = questions[currentQuestionIndex].answers;
    const correctAnswer = answers.filter((answer) => answer.correct == true)[0];

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach((button) => {
        button.disabled = true
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
        questionElement.innerHTML = `Voce acertou ${score} de ${questions.length}`;
        nextButton.innerHTML = "Jogar De novo";
        nextButton.style.display = "block";
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})
startQuiz();

