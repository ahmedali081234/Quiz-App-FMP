// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0OQFqXH-Wz9h0uctJ7Ro-c6FZLGZWobA",
  authDomain: "quiz-app-d2e85.firebaseapp.com",
  databaseURL: "https://quiz-app-d2e85-default-rtdb.firebaseio.com",
  projectId: "quiz-app-d2e85",
  storageBucket: "quiz-app-d2e85.firebasestorage.app",
  messagingSenderId: "751105352941",
  appId: "1:751105352941:web:4702f6e7d6888e4bd3d8e4",
  measurementId: "G-FXBQ0YKFG5"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const database = firebase.database();

var currentUser = null;
var currentUserName = null;

// Check authentication state on page load
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        currentUser = user;
        currentUserName = user.displayName || user.email;
        document.getElementById("signupArea").style.display = "none";
        document.getElementById("startArea").style.display = "block";
    } else {
        currentUser = null;
        document.getElementById("signupArea").style.display = "block";
        document.getElementById("startArea").style.display = "none";
    }
});

function toggleAuth() {
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
    
    if (signupForm.style.display === "none") {
        signupForm.style.display = "block";
        loginForm.style.display = "none";
        clearAuthForms();
    } else {
        signupForm.style.display = "none";
        loginForm.style.display = "block";
        clearAuthForms();
    }
}

function clearAuthForms() {
    document.getElementById("signupForm").reset();
    document.getElementById("loginForm").reset();
    document.getElementById("authError").innerHTML = "";
}

function handleSignup() {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const errorDiv = document.getElementById("authError");
    
    errorDiv.innerHTML = "";
    
    if (!name || !email || !password) {
        errorDiv.innerHTML = "Please fill in all fields";
        return;
    }
    
    if (password.length < 6) {
        errorDiv.innerHTML = "Password must be at least 6 characters";
        return;
    }
    
    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            user.updateProfile({
                displayName: name
            }).then(() => {
                currentUser = user;
                currentUserName = name;
                console.log("User created:", user.email);
                clearAuthForms();
            });
        })
        .catch((error) => {
            console.error("Error:", error.message);
            errorDiv.innerHTML = error.message;
        });
}

function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorDiv = document.getElementById("authError");
    
    errorDiv.innerHTML = "";
    
    if (!email || !password) {
        errorDiv.innerHTML = "Please fill in all fields";
        return;
    }
    
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            currentUser = user;
            currentUserName = user.displayName || user.email;
            console.log("User logged in:", user.email);
            clearAuthForms();
        })
        .catch((error) => {
            console.error("Error:", error.message);
            errorDiv.innerHTML = error.message;
        });
}

function logout() {
    auth.signOut()
        .then(() => {
            currentUser = null;
            currentUserName = null;
            console.log("User logged out");
        })
        .catch((error) => {
            console.error("Error logging out:", error.message);
        });
}

function startQuiz() {
    document.getElementById("startArea").style.display = "none";
    document.getElementById("loading").style.display = "block";
    fetchQuestions();
}

var quiz = [];
var currentQuestion = 0;
var score = 0;
var selected = -1;
var answered = false;

function fetchQuestions() {
    document.getElementById("loading").style.display = "block";
    const questionsRef = database.ref('questions');
    questionsRef.once('value', (snapshot) => {
        const data = snapshot.val();
        if (data && Object.values(data).length > 0) {
            quiz = Object.values(data);
        } else {
            // Fallback sample questions if database is empty
            quiz = [
                {
                    q: "Which HTML tag is used to define the most important heading?",
                    options: ["<heading>", "<h1>", "<head>", "<header>"],
                    answer: 1
                },
                {
                    q: "What does CSS stand for?",
                    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style System"],
                    answer: 1
                },
                {
                    q: "Which property is used to change the background color in CSS?",
                    options: ["color", "background-color", "bg-color", "background"],
                    answer: 1
                },
                {
                    q: "In JavaScript, which keyword is used to declare a variable?",
                    options: ["variable", "var", "declare", "let"],
                    answer: 1
                },
                {
                    q: "What is the correct HTML tag for creating a clickable button?",
                    options: ["<click>", "<button>", "<btn>", "<input>"],
                    answer: 1
                },
                {
                    q: "Which CSS property is used to make text bold?",
                    options: ["text-weight", "font-weight", "bold", "font-style"],
                    answer: 1
                },
                {
                    q: "How do you add a comment in JavaScript?",
                    options: ["<!-- comment -->", "// comment", "# comment", "{ comment }"],
                    answer: 1
                },
                {
                    q: "Which HTML attribute is used to provide additional information about an element?",
                    options: ["data", "info", "title", "desc"],
                    answer: 2
                },
                {
                    q: "What does the JavaScript 'console.log()' function do?",
                    options: ["Logs in to console", "Deletes data", "Prints output to console", "Creates a new array"],
                    answer: 2
                },
                {
                    q: "Which CSS property is used to center text horizontally?",
                    options: ["center-text", "text-align: center", "align", "text-center"],
                    answer: 1
                }
            ];
        }
        document.getElementById("loading").style.display = "none";
        document.getElementById("quizArea").style.display = "block";
        loadQuestion();
    }).catch((error) => {
        console.error("Error fetching questions:", error);
        // Fallback to sample questions on error
        quiz = [
            {
                q: "Which HTML tag is used to define the most important heading?",
                options: ["<heading>", "<h1>", "<head>", "<header>"],
                answer: 1
            },
            {
                q: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style System"],
                answer: 1
            },
            {
                q: "Which property is used to change the background color in CSS?",
                options: ["color", "background-color", "bg-color", "background"],
                answer: 1
            },
            {
                q: "In JavaScript, which keyword is used to declare a variable?",
                options: ["variable", "var", "declare", "let"],
                answer: 1
            },
            {
                q: "What is the correct HTML tag for creating a clickable button?",
                options: ["<click>", "<button>", "<btn>", "<input>"],
                answer: 1
            },
            {
                q: "Which CSS property is used to make text bold?",
                options: ["text-weight", "font-weight", "bold", "font-style"],
                answer: 1
            },
            {
                q: "How do you add a comment in JavaScript?",
                options: ["<!-- comment -->", "// comment", "# comment", "{ comment }"],
                answer: 1
            },
            {
                q: "Which HTML attribute is used to provide additional information about an element?",
                options: ["data", "info", "title", "desc"],
                answer: 2
            },
            {
                q: "What does the JavaScript 'console.log()' function do?",
                options: ["Logs in to console", "Deletes data", "Prints output to console", "Creates a new array"],
                answer: 2
            },
            {
                q: "Which CSS property is used to center text horizontally?",
                options: ["center-text", "text-align: center", "align", "text-center"],
                answer: 1
            }
        ];
        document.getElementById("loading").style.display = "none";
        document.getElementById("quizArea").style.display = "block";
        loadQuestion();
    });
}

function loadQuestion() {

document.getElementById("qNumber").innerText =
"Question " + (currentQuestion + 1) + " / " + quiz.length;

document.getElementById("question").innerText =
quiz[currentQuestion].q;

var options = document.getElementsByClassName("option");

for (var i = 0; i < options.length; i++) {
options[i].innerText = quiz[currentQuestion].options[i];
options[i].classList.remove("selected", "correct", "wrong");
options[i].style.pointerEvents = "auto";
}

selected = -1;
answered = false;
document.getElementById("nextBtn").innerText = "Next";
document.getElementById("nextBtn").style.display = "block";
}

function selectOption(index) {
    if (answered) return; // Prevent further clicks after answering
    
    var options = document.getElementsByClassName("option");
    
    // Disable all options
    for (var i = 0; i < options.length; i++) {
        options[i].style.pointerEvents = "none";
    }
    
    selected = index;
    answered = true;
    
    var correctAnswer = quiz[currentQuestion].answer;
    
    if (index === correctAnswer) {
        // Correct answer - show green
        options[index].classList.add("correct");
        score++;
    } else {
        // Wrong answer - show red
        options[index].classList.add("wrong");
        // Show correct answer in green
        options[correctAnswer].classList.add("correct");
    }
}

function nextQuestion() {

if (!answered) {
alert("Please select an option");
return;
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
document.getElementById("resultArea").classList.add("fade-in");

document.getElementById("finalScore").innerText =
"Your Score: " + score + " / " + quiz.length;
}

function saveScore() {
    if (!currentUser) {
        alert("Please log in first!");
        return;
    }
    
    // Save score to Firebase with authenticated user's email
    const scoresRef = database.ref('scores');
    scoresRef.push({
        userEmail: currentUser.email,
        userName: currentUserName,
        score: score,
        total: quiz.length,
        timestamp: new Date().toISOString()
    }).then(() => {
        alert("Score saved successfully!");
        console.log("Score saved for:", currentUser.email);
    }).catch((error) => {
        console.error("Error saving score:", error);
        alert("Error saving score. Please try again.");
    });
}

function restartQuiz() {

currentQuestion = 0;
score = 0;
answered = false;

document.getElementById("quizArea").style.display = "block";
document.getElementById("resultArea").style.display = "none";

loadQuestion();
}

// App initialization - removed auto-fetch, will be triggered by startQuiz button

