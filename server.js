const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static("public"));

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const questionsFile = path.join(dataDir, "questions.json");
const resultsFile = path.join(dataDir, "results.json");

if (!fs.existsSync(questionsFile)) fs.writeFileSync(questionsFile, "[]");
if (!fs.existsSync(resultsFile)) fs.writeFileSync(resultsFile, "[]");

// Add question
app.post("/add-question", (req, res) => {
    let questions = JSON.parse(fs.readFileSync(questionsFile));
    questions.push(req.body);
    fs.writeFileSync(questionsFile, JSON.stringify(questions, null, 2));
    res.json({ success: true });
});

// Clear questions by subject
app.post("/clear-questions", (req, res) => {
    let questions = JSON.parse(fs.readFileSync(questionsFile));
    questions = questions.filter(q => q.subject !== req.body.subject);
    fs.writeFileSync(questionsFile, JSON.stringify(questions, null, 2));
    res.sendStatus(200);
});

// Get questions
app.get("/get-questions", (req, res) => {
    const subject = req.query.subject;
    let questions = JSON.parse(fs.readFileSync(questionsFile));
    if (subject) questions = questions.filter(q => q.subject === subject);
    res.json(questions);
});

// Submit quiz
app.post("/submit-quiz", (req, res) => {
    let results = JSON.parse(fs.readFileSync(resultsFile));
    results.push(req.body);
    fs.writeFileSync(resultsFile, JSON.stringify(results, null, 2));
    res.sendStatus(200);
});

// Get results
app.get("/get-results", (req, res) => {
    const results = JSON.parse(fs.readFileSync(resultsFile));
    res.json(results);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
