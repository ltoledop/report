module.exports = async (playlist, clientId, days, Playlist, Contents) => {
    const resp = [];
    
    for (let k = 0; k < days.length; k++) {
        const dayHash = days[k]._id;
        const playlistArray = [];
        for( let i = 0; i < playlist.length; i++ ) {
            const playlistId = playlist[i];
            const playlists = await Playlist.findOne({ playlistId : playlistId });
            if (playlists) {
                const playlistHash = playlists._id;
                const contents = await Contents.find({ dayId : dayHash, playlistId : playlistHash, clientId : clientId });
                const jsonPlaylist = { playlistId : playlistId, name : playlists.namePlaylist, quantityContents : 0, contents : [] };
                for ( let j = 0; j < contents.length; j++ ) {
                    const jsonContent = {
                        playlistId : contents[j].playlistId,
                        nameContent : contents[j].nameContent,
                        nameClient : contents[j].nameClient,
                        nameSlot : contents[j].nameSlot,
                        quantity : contents[j].count
                    };
                    jsonPlaylist.quantityContents += contents[j].count;
                    jsonPlaylist.contents.push(jsonContent);
                }
                playlistArray.push(jsonPlaylist);
            }
        }
        const jsonDay = { day : days[k].day, reports : [] };
        jsonDay.reports = playlistArray;
        resp.push(jsonDay);
    }

    return resp;
}