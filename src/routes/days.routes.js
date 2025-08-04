const express = require('express');
const route = express.Router();
const daysControllers = require('../controllers/days.controllers');

module.exports = app => {
    route.post('/days/create', daysControllers.createDay);
    app.use(route);
};