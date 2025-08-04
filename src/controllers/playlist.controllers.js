const playlistControllers = {};
const Playlist = require('../models/playlist.models');
const Response = require('../helpers/response.helpers');

playlistControllers.create = async (req, res) => {
    try {
        const playlistId = (req.body.playlistId === undefined) ? "" : req.body.playlistId;
        const namePlaylist = (req.body.namePlaylist === undefined) ? "" : req.body.namePlaylist;
        if (playlistId === "" || namePlaylist === "") {
            res.json(Response.response(300, 'Fields required', {}));
        } else {
            const playlist = new Playlist();
            playlist.playlistId = playlistId;
            playlist.namePlaylist = namePlaylist;
            const resp = await playlist.save();
            if (resp) {
                res.json(Response.response(200, 'Playlist created successfully', resp));
            } else {
                res.json(Response.response(500, 'Error in the insert Playlist', {}));
            }
        }
    } catch (error) {
        res.json(Response.response(400, 'Error in the code, verifiqued please', {}));
    }
}

playlistControllers.getAll = async (req, res) => {
    const resp = await Playlist.find();
    res.json(Response.response(200, 'Playlist get successfully', resp));
}

module.exports = playlistControllers;