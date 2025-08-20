const questions = [
    {
        question: "Which is larget animal in the world?",
        answer: [
            {text: "Shark", correct: false},
            {text: "Blue Whale", correct: true},
            {text: "Elephant", correct:false},
            {text: "Giraffe", correct: false},
        ]
    },
    {
         question: "Which is the Smallest continent in the world?",
        answer: [
            {text: "Asia", correct: false},
            {text: "Australia", correct: true},
            {text: "Arctic", correct:false},
            {text: "Africe", correct: false},
        ]
    },
    {
        question: "Which is the Smallest Contry in the world?",
        answer: [
            {text: "Vatican City", correct: true},
            {text: "Bhutan", correct: false},
            {text: "Nepal", correct:false},
            {text: "Shri lanka", correct: false},
        ]
    },
    {
        question: "Which is larget Desert in the world?",
        answer: [
            {text: "Kalahari", correct: false},
            {text: "Gobi", correct: false},
            {text: "Sahara", correct:true},
            {text: "none", correct: false},
        ]
    }

];
 const questionElement = document.getElementById("question");
 const answerElement = document.getElementById("answer-buttons");
 const nextButton = document.getElementById("next-btn");


 let currentQuestionIndex =0;
 let score =0;

  function startQuiz() {
    currentQuestionIndex=0;
    score =0;
    nextButton.innerHTML ="Next";
    showQuestion();
  }

  function showQuestion() {
     
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answer.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
       answerElement.appendChild(button);
       if(answer.correct){
        button.dataset.correct = answer.correct;
       }

       button.addEventListener ("click", selectAnswer);
    });
  }

    function resetState(){
        nextButton.style.display = "none";
        while (answerElement.firstChild){
            answerElement.removeChild(answerElement.firstChild);
        }
    }

function selectAnswer(e){
   const selectedBtn = e.target;
   const iscorrect = selectedBtn.dataset.correct === "true";
   if(iscorrect){
    selectedBtn.classList.add("correct");
    score++;

   }else {
    selectedBtn.classList.add("incorrect");
   }
   Array.from(answerElement.children).forEach(button =>{
    if(button.dataset.correct=== "true"){
        button.classList.add("correct");
    }
    button.disabled = true;
   });
   nextButton.style.display ="block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You Score ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}


  function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length) {
        showQuestion();
    }else{
        showScore();
    }
  }


  nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
  })

    startQuiz();