let currentQuestions = [];

// Load quiz
function loadQuestions() {
    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value;

    if (!name) {
        alert("Enter your name");
        return;
    }

    fetch(`/get-questions?subject=${subject}`)
        .then(res => res.json())
        .then(questions => {
            currentQuestions = questions;
            const quizDiv = document.getElementById("quiz");
            quizDiv.innerHTML = "";

            questions.forEach((q, i) => {
                const div = document.createElement("div");
                div.className = "mini-card";
                div.innerHTML = `
                    <p>${i + 1}. ${q.question}</p>
                    <input type="text" id="answer-${i}" placeholder="Your answer">
                `;
                quizDiv.appendChild(div);
            });

            document.getElementById("scoreCard").style.display = "none";
        });
}

// Submit quiz
function submitQuiz() {
    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value;

    if (!currentQuestions.length) {
        alert("Load questions first");
        return;
    }

    let score = 0;
    currentQuestions.forEach((q, i) => {
        const ans = document.getElementById(`answer-${i}`).value.trim();
        if (ans.toLowerCase() === q.answer.toLowerCase()) score++;
    });

    // Show score card
    const scoreCard = document.getElementById("scoreCard");
    scoreCard.style.display = "block";
    scoreCard.innerHTML = `<h3>Hi ${name}!</h3>
                           <p>Your Score: <strong>${score}/${currentQuestions.length}</strong></p>
                           <p>Subject: ${subject}</p>`;

    // Save score
    fetch("/submit-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, subject, score })
    })
        .then(() => { document.getElementById("quiz").innerHTML = ""; });
}
