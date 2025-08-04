module.exports = async (arrayCount) => {
    const lengthValidate    = arrayCount.length;
    let newArrayReportPDF = [];
    if (lengthValidate > 0) {
        const contentsArray = [];
        for (let i = 0; i < arrayCount.length; i++) {
            const reports = arrayCount[i].reports;
            const day = arrayCount[i].day;
            for (let j = 0; j < reports.length; j++) {
                const playlist = reports[j].name;
                const playlistd = reports[j].playlistId;
                const contents = reports[j].contents;
                for (let k = 0; k < contents.length; k++) {
                    const jsonContentsPlaylist = {
                        day: day,
                        playlistId: playlistd,
                        playlistName: playlist,
                        contentsName: contents[k].nameContent,
                        nameSlot: contents[k].nameSlot,
                        quantity: contents[k].quantity
                    }
                    contentsArray.push(jsonContentsPlaylist);
                }
            }
        }

        // Separamos los días
        const newDaysArray = [];
        contentsArray.forEach(days => {
            if (!newDaysArray.find(e => e.day == days.day)) {
                const { day } = days
                newDaysArray.push({ day });
            }
        });

        // Separamos los contents únicos
        const newContentsArray = [];
        contentsArray.forEach(contents => {
            if (!newContentsArray.find(e => e.contentsName == contents.contentsName)) {
                const { day, playlistId, playlistName, contentsName, nameSlot, quantity } = contents
                newContentsArray.push({ day, playlistId, playlistName, contentsName, nameSlot, quantity });
            }
        });

        var newDataArray = [];

        //Realizar contador por playlist
        for (let x = 0; x < newDaysArray.length; x++) {
            const daysId = newDaysArray[x].day;
            const newReport = contentsArray.filter((e) => e.day == daysId);
            for (let l = 0; l < newContentsArray.length; l++) {
                const contentsName = newContentsArray[l].contentsName;
                const contents = newReport.filter((i) => i.contentsName == contentsName);
                if (contents.length > 0) {
                    const contentNameNew = contents[0].contentsName;
                    const newPlaylistArray = [];
                    contents.forEach(playlist => {
                        if (!newPlaylistArray.find(e => e.playlistId == playlist.playlistId && e.nameSlot == playlist.nameSlot)) {
                            const { playlistId, playlistName, nameSlot } = playlist
                            newPlaylistArray.push({ playlistId, playlistName, nameSlot });
                        }
                    });

                    const newArrayPlaylistQuantity = [];

                    for (let c = 0; c < newPlaylistArray.length; c++) {
                        const playlistIdNew = newPlaylistArray[c].playlistId;
                        const playlistNameNew = newPlaylistArray[c].playlistName;
                        const slotNameNew = newPlaylistArray[c].nameSlot;
                        var quantity = 0;
                        const contentsNewQuantity = contents.filter((b) => b.playlistId == playlistIdNew && b.nameSlot == slotNameNew);
                        for (let v = 0; v < contentsNewQuantity.length; v++) {
                            quantity += contentsNewQuantity[v].quantity;
                        }
                        const jsonPlaylistNew = { playlistId: playlistIdNew, playlistName: playlistNameNew, quantity: quantity, nameSlot : slotNameNew };
                        newArrayPlaylistQuantity.push(jsonPlaylistNew);
                    }

                    const json = {
                        day: daysId,
                        contentName: contentNameNew,
                        playlist: newArrayPlaylistQuantity
                    };

                    newDataArray.push(json);
                }
            }
        }

        // Realizar contador por contenidos
        for (var u = 0; u < newDataArray.length; u++) {
            const playlist = newDataArray[u].playlist;
            var quantity = 0;
            for (let h = 0; h < playlist.length; h++) {
                quantity += playlist[h].quantity;
            }

            /*
            const day = newDataArray[u].day;
            const contentName = newDataArray[u].contentName;
            // Añadir slots con la playlist
            for (let p = 0; p < playlist.length; p++) {
                const playlistId = playlist[p].playlistId;
                const filterData = contentsArray.filter((e) => e.contentsName == contentName && e.day == day && e.playlistId == playlistId );
                const slotsArray = [];
                for (let q = 0; q < filterData.length; q++) {
                    const nameSlot = filterData[q].nameSlot;
                    slotsArray.push(nameSlot);
                }
                playlist[p].nameSlot = slotsArray.toString();
            }
            */

            newDataArray[u].quantity = quantity;
        }

        // Realizar contador por día
        const newDataDaysQuantityArrray = [];
        for (let y = 0; y < newDaysArray.length; y++) {
            const day = newDaysArray[y].day;
            const daysContents = newDataArray.filter((e) => e.day == day);
            const json = { day: day, quantity: 0, contents: daysContents };
            var quantity = 0;
            for (let r = 0; r < daysContents.length; r++) {
                quantity += daysContents[r].quantity;
            }
            json.quantity = quantity;
            newDataDaysQuantityArrray.push(json);
        }
        
        newArrayReportPDF = await newDataDaysQuantityArrray;
    }

    return newArrayReportPDF;
}