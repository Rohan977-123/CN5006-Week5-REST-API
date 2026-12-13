const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4Lab');

const MONGO_URI = 'mongodb://127.0.0.1:27017/Employee';

// Home route
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// Display employee form
app.get('/Showform', (req, res) => {
    res.sendFile('PersonForm.html', {
        root: __dirname
    });
});

// Insert one employee
app.post('/insertOne', async (req, res) => {
    try {
        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );

        res.status(201).json({
            status: true,
            message: "Person inserted successfully",
            data: result
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Find all employees
app.get('/persons', async (req, res) => {
    try {
        console.log("calling all find");
        const result = await findAll();
        res.json(result);
        console.log("result");
    } catch (err) {
        res.status(500).json(err);
    }
});

// Portfolio Activity 1: Insert Many
app.post('/insertMany', async (req, res) => {
    try {
        const result = await insertMany(req.body);

        res.status(201).json({
            status: true,
            message: "Multiple persons inserted successfully",
            data: result
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Portfolio Activity 2: Find Females Over 30
app.get('/findFemalesOver30', async (req, res) => {
    try {
        const result = await findFemalesOver30();

        res.json({
            status: true,
            message: "Female employees aged 30 or above",
            data: result
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Portfolio Activity 3: Count Documents
app.get('/countDocuments', async (req, res) => {
    try {
        const result = await countDocuments();

        res.json({
            status: true,
            totalRecords: result
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Portfolio Activity 4: Update Many Persons
app.put('/updateManyPersons', async (req, res) => {
    try {
        const { condition, update } = req.body;

        if (!condition || typeof condition !== 'object' ||
            Array.isArray(condition) ||
            Object.keys(condition).length === 0 || !update) {
            return res.status(400).json({
                status: false,
                message: "Condition and update are required"
            });
        }

        const result = await updateManyPersons(
            condition,
            update
        );

        res.json({
            status: true,
            message: "Multiple persons updated successfully",
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Portfolio Activity 5: Delete Many Persons
app.delete('/deleteManyPersons', async (req, res) => {
    try {
        const { condition } = req.body;

        if (!condition || typeof condition !== 'object' ||
            Array.isArray(condition) ||
            Object.keys(condition).length === 0) {
            return res.status(400).json({
                status: false,
                message: "Delete condition is required"
            });
        }

        const result = await deleteManyPersons(condition);

        res.json({
            status: true,
            message: "Multiple persons deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// Start server after MongoDB connection
const PORT = 5000;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(PORT, '127.0.0.1', () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(new Date().toLocaleString());
            console.log("Rohan Sharma");
        });
    })
    .catch(err => console.log(err));
