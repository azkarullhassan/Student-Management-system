const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Data file path
const dataPath = path.join(__dirname, 'data.json');

// Helper function to read data
function readData() {
    try {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { students: [], courses: [] };
    }
}

// Helper function to write data
function writeData(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// API Routes

// Get all students
app.get('/api/students', (req, res) => {
    const data = readData();
    res.json(data.students);
});

// Add a new student
app.post('/api/students', (req, res) => {
    const data = readData();
    const newStudent = {
        id: 'IT2023' + (data.students.length + 1).toString().padStart(3, '0'),
        ...req.body,
        createdAt: new Date().toISOString()
    };
    data.students.push(newStudent);
    writeData(data);
    res.json(newStudent);
});

// Update a student
app.put('/api/students/:id', (req, res) => {
    const data = readData();
    const index = data.students.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        data.students[index] = { ...data.students[index], ...req.body };
        writeData(data);
        res.json(data.students[index]);
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
});

// Delete a student
app.delete('/api/students/:id', (req, res) => {
    const data = readData();
    const index = data.students.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        data.students.splice(index, 1);
        writeData(data);
        res.json({ message: 'Student deleted successfully' });
    } else {
        res.status(404).json({ error: 'Student not found' });
    }
});

// Get all courses
app.get('/api/courses', (req, res) => {
    const data = readData();
    res.json(data.courses);
});

// Add a new course
app.post('/api/courses', (req, res) => {
    const data = readData();
    const newCourse = {
        id: req.body.code,
        ...req.body,
        createdAt: new Date().toISOString()
    };
    data.courses.push(newCourse);
    writeData(data);
    res.json(newCourse);
});

// Update a course
app.put('/api/courses/:id', (req, res) => {
    const data = readData();
    const index = data.courses.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
        data.courses[index] = { ...data.courses[index], ...req.body };
        writeData(data);
        res.json(data.courses[index]);
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});

// Delete a course
app.delete('/api/courses/:id', (req, res) => {
    const data = readData();
    const index = data.courses.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
        data.courses.splice(index, 1);
        writeData(data);
        res.json({ message: 'Course deleted successfully' });
    } else {
        res.status(404).json({ error: 'Course not found' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});