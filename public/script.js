let currentQuestions = [];

// ===== STUDENT FUNCTIONS =====

// Load questions for selected subject
function loadQuestions() {
    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value;

    if (!name) {
        alert("Please enter your name");
        return;
    }

    fetch(`/get-questions?subject=${subject}`)
        .then(res => res.json())
        .then(questions => {
            currentQuestions = questions;
            const quizDiv = document.getElementById("quiz");
            quizDiv.innerHTML = "";

            // Each question in its own mini-card
            questions.forEach((q, index) => {
                const div = document.createElement("div");
                div.className = "mini-card";
                div.innerHTML = `
                    <p>${index + 1}. ${q.question}</p>
                    <input type="text" id="answer-${index}" placeholder="Your answer">
                `;
                quizDiv.appendChild(div);
            });

            // Hide previous score card if present
            document.getElementById("scoreCard").style.display = "none";
        });
}

// Submit quiz and calculate score
function submitQuiz() {
    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value;

    if (!currentQuestions.length) {
        alert("Load the questions first!");
        return;
    }

    let score = 0;
    currentQuestions.forEach((q, i) => {
        const ans = document.getElementById(`answer-${i}`).value.trim();
        if (ans.toLowerCase() === q.answer.toLowerCase()) score++;
    });

    // Show mini score card
    const scoreCard = document.getElementById("scoreCard");
    scoreCard.style.display = "block";
    scoreCard.innerHTML = `<h3>Hi ${name}!</h3>
                           <p>Your Score: <strong>${score}/${currentQuestions.length}</strong></p>
                           <p>Subject: ${subject}</p>`;

    // Save score on server
    fetch("/submit-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject, score })
    })
        .then(() => {
            // Clear quiz area
            document.getElementById("quiz").innerHTML = "";
        });
}
