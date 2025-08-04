const express = require('express');
const contentControllers = require('../controllers/contents.controllers');
const route = express.Router();
const contentsControllers = require('../controllers/contents.controllers');

module.exports = app => {
    route.post('/content/create', contentsControllers.create);
    route.post('/content/report', contentControllers.reportFilter);
    route.get('/content/getAll', contentsControllers.getAll);
    route.post('/content/report/pdf', contentsControllers.reportPDF);
    app.use(route);
};