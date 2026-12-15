
const express = require('express');

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Garima", course: "CSE" },
    { id: 2, name: "kanak", course: "CSE-aiml" },
    { id: 3, name: "Ga", course: "CSE-ds" }
];

// GET API
app.get('/students', (req, res) => {
    res.json(students);
});

// POST API
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

