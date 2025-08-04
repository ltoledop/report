const mongoose = require('mongoose');
const { Schema } = mongoose;

const playlistSchema = Schema({
    playlistId : { type : String },
    namePlaylist : { type : String }
}, { versionKey: false });

module.exports = mongoose.model('playlist', playlistSchema);