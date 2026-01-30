var quiz = [
{
q: "What does HTML stand for?",
options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
answer: 0
},
{
q: "Which tag is used for main heading in HTML?",
options: ["<h1>", "<p>", "<img>", "<div>"],
answer: 0
},
{
q: "CSS is used for?",
options: ["Structure", "Styling", "Database", "Server"],
answer: 1
},
{
q: "Which property changes text color in CSS?",
options: ["font", "background-color", "color", "style"],
answer: 2
},
{
q: "JavaScript is used for?",
options: ["Design", "Structure", "Interactivity", "Hosting"],
answer: 2
},
{
q: "Which keyword declares variable in JavaScript?",
options: ["var", "int", "string", "data"],
answer: 0
},
{
q: "Which tag is used to insert image in HTML?",
options: ["<img>", "<image>", "<pic>", "<src>"],
answer: 0
},
{
q: "CSS file extension is?",
options: [".html", ".css", ".js", ".php"],
answer: 1
},
{
q: "JavaScript file extension is?",
options: [".js", ".java", ".script", ".jsx"],
answer: 0
},
{
q: "Which tag is used to create link in HTML?",
options: ["<a>", "<link>", "<href>", "<url>"],
answer: 0
}
];

var currentQuestion = 0;
var score = 0;
var selected = -1;

function loadQuestion() {

document.getElementById("qNumber").innerText =
"Question " + (currentQuestion + 1) + " / " + quiz.length;

document.getElementById("question").innerText =
quiz[currentQuestion].q;

var options = document.getElementsByClassName("option");

for (var i = 0; i < options.length; i++) {
options[i].innerText = quiz[currentQuestion].options[i];
options[i].classList.remove("selected");
}

selected = -1;
}

function selectOption(index) {

var options = document.getElementsByClassName("option");

for (var i = 0; i < options.length; i++) {
options[i].classList.remove("selected");
}

options[index].classList.add("selected");
selected = index;
}

function nextQuestion() {

if (selected == -1) {
alert("Please select an option");
return;
}

if (selected === quiz[currentQuestion].answer) {
score++;
}

currentQuestion++;

if (currentQuestion < quiz.length) {
loadQuestion();
} else {
showResult();
}
}

function showResult() {

document.getElementById("quizArea").style.display = "none";
document.getElementById("resultArea").style.display = "block";

document.getElementById("finalScore").innerText =
"Your Score: " + score + " / " + quiz.length;
}

function restartQuiz() {

currentQuestion = 0;
score = 0;

document.getElementById("quizArea").style.display = "block";
document.getElementById("resultArea").style.display = "none";

loadQuestion();
}

loadQuestion();
