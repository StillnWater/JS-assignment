const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 2 + 2?", answer: "4" },
  { question: "How many continents are there in the world?", answer: "7" },
  {
    question: "Which language is used for making interactive websites?",
    answer: "javascript",
  },
];

function runQuiz() {
  let score = 0;
  const n = quizQuestions.length;
  for (let i = 0; i < n; i++) {
    const ques = quizQuestions[i].question;
    const ans = quizQuestions[i].answer.toLowerCase();
    const userAnswer = prompt(ques).toLowerCase().trim();
    if (userAnswer == ans) {
      alert("Correct Answer");
      score++;
    } 
    else {
      alert(`Wrong Answer. The Correct Answer is ${ans}`);
    }
  }
  alert(`Quiz Over! Your final score is ${score} out of ${n}`);
}

runQuiz();