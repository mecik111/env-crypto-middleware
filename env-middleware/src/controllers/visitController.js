const Visit = require('../models/visitModel');
const { encrypt, decrypt } = require('../crypto/encrypt');

exports.newForm = (req, res) => {
    res.render('pages/visits/new');
};

exports.create = async (req, res) => {
    await Visit.createVisit({
        patientName: req.body.patientName,
        pesel: encrypt(req.body.pesel),
        note: encrypt(req.body.note),
        date: req.body.date
    });
    res.redirect('/visits/new');
};

exports.list = async (req, res) => {
    const visits = await Visit.getAllVisits();
    res.render('pages/visits/list', { 
        visits: visits.map(v => ({
            ...v,
            id: v._id?.toString?.() ?? String(v._id),
            pesel: decrypt(v.pesel),
            note: decrypt(v.note)
        }))
    });
};

exports.remove = async (req, res) => {
    try {
        await Visit.deleteVisitById(req.params.id);
        return res.redirect('/visits/list');
    } catch (err) {
        return res.status(400).send('Nieprawidłowe ID rezerwacji');
    }
};