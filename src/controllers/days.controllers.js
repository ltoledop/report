const daysControllers = {};
const Days = require('../models/days.models');

daysControllers.createDay = async (req, res) => {
    const { day, hourStart, hourEnd } = req.body;
    const days = new Days();
    days.day = new Date(2021, 02, 14);
    days.hourStart = hourStart;
    days.hourEnd = hourEnd;
    const resp = await days.save();
    if (resp) {
        res.json({ status : true, message : 'Days created successfully', data : resp });
    } else {
        res.json({ status : false, message : 'Error in the database', data : [] });
    }
}

module.exports = daysControllers;