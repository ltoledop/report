const Days = require('../routes/days.routes');
const Playlist = require('../routes/playlist.routes');
const Contents = require('../routes/contents.routes');

module.exports = app => {
    Days(app);
    Playlist(app);
    Contents(app);
    return app;
};