const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    salary: Number
});

const Person = mongoose.model('Person', PersonSchema);

// Insert one employee
async function insertOne(name, age, gender, salary) {
    return await Person.create({
        name,
        age,
        gender,
        salary
    });
}

// Insert multiple employees
async function insertMany(persons) {
    return await Person.insertMany(persons);
}

// Find all employees
async function findAll() {
    return await Person.find();
}

// Find female employees aged 30 or above
async function findFemalesOver30() {
    return await Person.find({
        gender: "Female",
        age: { $gte: 30 }
    });
}

// Count employee records
async function countDocuments() {
    return await Person.countDocuments();
}

// Update multiple employees
async function updateManyPersons(condition, update) {
    return await Person.updateMany(condition, update);
}

// Delete multiple employees
async function deleteManyPersons(condition) {
    return await Person.deleteMany(condition);
}

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
};
