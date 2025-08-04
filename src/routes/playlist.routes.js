const express = require('express');
const route = express.Router();
const playlistControllers = require('../controllers/playlist.controllers');

module.exports = app => {
    route.post('/playlist/create', playlistControllers.create);
    route.get('/playlist/getAll', playlistControllers.getAll);
    app.use(route);
};