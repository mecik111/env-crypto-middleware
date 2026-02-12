const { getDB } = require('../data/db');
const { ObjectId } = require('mongodb');

function createVisit(visit) {
    const db = getDB();
    return db.collection('visits').insertOne(visit);
}

function getAllVisits() {
    const db = getDB();
    return db.collection('visits').find().toArray();
}

function deleteVisitById(id) {
    const db = getDB();
    return db.collection('visits').deleteOne({ _id: new ObjectId(id) });
}

module.exports = { createVisit, getAllVisits, deleteVisitById };