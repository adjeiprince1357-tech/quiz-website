let questions = [];

// Load all questions on page load
window.onload = () => {
    fetch("/get-questions")
        .then(res => res.json())
        .then(data => {
            questions = data;
            renderPreview();
        });
};

// Add question
function addQuestion() {
    const subject = document.getElementById("subject").value;
    const questionText = document.getElementById("question").value.trim();
    const answer = document.getElementById("answer").value.trim();

    if (!questionText || !answer) {
        alert("Please enter both question and answer");
        return;
    }

    const newQuestion = { subject, question: questionText, answer };

    fetch("/add-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQuestion)
    })
        .then(res => res.json())
        .then(() => {
            questions.push(newQuestion);
            renderPreview();
            document.getElementById("question").value = "";
            document.getElementById("answer").value = "";
        });
}

// Clear questions for selected subject
function clearQuestions() {
    const subject = document.getElementById("subject").value;

    fetch("/clear-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject })
    })
        .then(() => {
            questions = questions.filter(q => q.subject !== subject);
            renderPreview();
        });
}

// Show preview of questions in mini cards
function renderPreview() {
    const previewDiv = document.getElementById("questionPreview");
    previewDiv.innerHTML = "";
    questions.forEach(q => {
        const div = document.createElement("div");
        div.className = "mini-card";
        div.innerHTML = `<strong>${q.subject}</strong>: ${q.question} <br> Answer: ${q.answer}`;
        previewDiv.appendChild(div);
    });
}
