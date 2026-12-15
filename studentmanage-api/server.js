
const express = require('express');
const app = express();

app.use(express.json());

let student = [
    { id: 1, name: "Garima", Branch: "CSE", Semester: 3 },
    { id: 2, name: "kanak", Branch: "CSE-aiml", Semester: 3 },
    { id: 3, name: "jhanvi", Branch: "CSE-ds", Semester: 3 }
];

// GET API
app.get('/student', (req, res) => {
    res.json(student);
});

// POST API
app.post('/student', (req, res) => {
    const newStudent = {
        id: student.length + 1,
        name: req.body.name,
        Branch: req.body.Branch,
        Semester: req.body.Semester
    };

    student.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT API
app.put('/student/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const foundStudent = student.find(s => s.id === id);

    if (!foundStudent) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    foundStudent.name = req.body.name;
    foundStudent.Branch = req.body.Branch;
    foundStudent.Semester = req.body.Semester;

    res.json({
        message: "Student updated successfully",
        student: foundStudent
    });
});
app.delete('/student/:id', (req, res) => {
    const id = parseInt(req.params.id);

    student = student.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully",
        students: student
    });
});

// Server
app.listen(2000, () => {
    console.log("Server is running on port 2000");
});
