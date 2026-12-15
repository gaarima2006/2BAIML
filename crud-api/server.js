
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

app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully",
        students: students
    });
});

    
// Server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
