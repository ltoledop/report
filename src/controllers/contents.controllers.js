const contentControllers = {};
const Playlist = require('../models/playlist.models');
const Contents = require('../models/contents.models');
const Day = require('../models/days.models');

const Response = require('../helpers/response.helpers');
const Days = require('../helpers/getDays.helpers');
const LogicReport = require('../helpers/logicReport.helpers');
const LogicPDF = require('../helpers/logicPDF.helpers');

contentControllers.create = async (req, res) => {
    try {
        const playlistId = (req.body.idPlayer === undefined) ? "" : req.body.idPlayer;
        const player = (req.body.player === undefined) ? "" : req.body.player;
        const slotId = (req.body.idSlot === undefined) ? "" : req.body.idSlot;
        const nameSlot = (req.body.slot === undefined) ? "" : req.body.slot;
        const contentId = (req.body.idContent === undefined) ? "" : req.body.idContent;
        const nameContent = (req.body.content === undefined) ? "" : req.body.content;
        const clientId = (req.body.idClient === undefined) ? "" : req.body.idClient;
        const nameClient = (req.body.client === undefined) ? "" : req.body.client;
        const nowDay = await Days();
        if (playlistId === "" || slotId === "" || contentId === "" || clientId === "" || nameSlot === "" || nameContent === "" || nameClient === "") {
            res.json(Response.response(300, 'Fields required', {}));
        } else {
            const days = await Day.findOne({ day: nowDay });
            const arrayDay = [];
            if (days) {
                arrayDay.push(days);
            } else {
                const day = new Day();
                const splitYear = parseInt(nowDay.split('-')[2]);
                const splitMonth = parseInt(nowDay.split('-')[1]);
                const splitDay = parseInt(nowDay.split('-')[0]);
                day.date = new Date(splitYear, splitMonth, splitDay);
                day.day = splitDay + '-' + splitMonth + '-' + splitYear;
                day.hourStart = '06:00';
                day.hourEnd = '19:00';
                const resp = await day.save();
                arrayDay.push(resp);
            }
            if (arrayDay[0]) {
                const dayHash = arrayDay[0]._id;
                const playlist = await Playlist.findOne({ playlistId: playlistId });
                const arrayPlaylist = [];
                if (playlist) {
                    arrayPlaylist.push(playlist);
                } else {
                    const split = player.split('Playlist - ');
                    const playlistName = split[1];
                    const playlistNew = new Playlist();
                    playlistNew.playlistId = playlistId;
                    playlistNew.namePlaylist = playlistName;
                    const resp = await playlistNew.save();
                    arrayPlaylist.push(resp);
                }
                const playlistHash = arrayPlaylist[0]._id;
                const contents = await Contents.findOne({ dayId: dayHash, playlistId: playlistHash, slotId: slotId, contentId: contentId, clientId: clientId });
                if (contents) {
                    const contentHash = contents._id;
                    const count = contents.count + 1;
                    contents.count = count;
                    const countReport = { count: count };
                    await Contents.findByIdAndUpdate(contentHash, countReport);
                    res.json(Response.response(200, 'Content update successfully', contents));
                } else {
                    const content = new Contents();
                    content.dayId = dayHash;
                    content.playlistId = playlistHash;
                    content.slotId = slotId;
                    content.nameSlot = nameSlot;
                    content.contentId = contentId;
                    content.nameContent = nameContent;
                    content.clientId = clientId;
                    content.nameClient = nameClient;
                    content.count = 1;
                    const resp = await content.save();
                    res.json(Response.response(200, 'Content add successfully', resp));
                }
            }
        }
    } catch (error) {
        res.json(Response.response(400, 'Error in the code, verifiqued please', {}));
    }
}

contentControllers.getAll = async (req, res) => {
    const contents = await Contents.find();
    const resp = await Playlist.populate(contents, { path: 'playlistId' });
    res.json(Response.response(200, 'Content query successfully', resp));
}

contentControllers.reportFilter = async (req, res) => {
    const { dateStart, dateEnd, playlist, clientId } = req.body;

    // Split DateStart
    const splitYearStart = parseInt(dateStart.split('-')[0]);
    const splitMonthStart = parseInt(dateStart.split('-')[1]);
    const splitDayStart = parseInt(dateStart.split('-')[2]);
    // Split DateEnd
    const splitYearEnd = parseInt(dateEnd.split('-')[0]);
    const splitMonthEnd = parseInt(dateEnd.split('-')[1]);
    const splitDayEnd = parseInt(dateEnd.split('-')[2]);

    const days = await Day.find(
        {
            "$and": [
                {
                    "date":
                        { "$gte": new Date(splitYearStart, splitMonthStart, splitDayStart) }
                },
                {
                    "date": {
                        "$lte": new Date(splitYearEnd, splitMonthEnd, splitDayEnd)
                    }
                }
            ]
        }
    );

    const resp = await LogicReport(playlist, clientId, days, Playlist, Contents);

    res.json(Response.response(200, 'Content query successfully', resp));
}

contentControllers.reportPDF = async (req, res) => {
    const { dateStart, dateEnd, playlist, clientId } = req.body;

    // Split DateStart
    const splitYearStart = parseInt(dateStart.split('-')[0]);
    const splitMonthStart = parseInt(dateStart.split('-')[1]);
    const splitDayStart = parseInt(dateStart.split('-')[2]);
    // Split DateEnd
    const splitYearEnd = parseInt(dateEnd.split('-')[0]);
    const splitMonthEnd = parseInt(dateEnd.split('-')[1]);
    const splitDayEnd = parseInt(dateEnd.split('-')[2]);

    const splitPlaylist = playlist.split(',');
    const playlistArrayBody = [];
    for (let i = 0; i < splitPlaylist.length; i++) {
        const playlistId = splitPlaylist[i];
        playlistArrayBody.push(parseInt(playlistId));
    }

    const days = await Day.find(
        {
            "$and": [
                {
                    "date":
                        { "$gte": new Date(splitYearStart, splitMonthStart, splitDayStart) }
                },
                {
                    "date": {
                        "$lte": new Date(splitYearEnd, splitMonthEnd, splitDayEnd)
                    }
                }
            ]
        }
    );

    const resp = await LogicReport(playlistArrayBody, clientId, days, Playlist, Contents);

    const arrayCount = resp;
    
    const respPDF = await LogicPDF(arrayCount);

    let quantityReportPDF = 0
    for (let q = 0; q < respPDF.length; q++) {
        quantityReportPDF += respPDF[q].quantity;
    }

    const response = {
        status : true,
        message : 'Reporte generado',
        quantityTotal : quantityReportPDF,
        data : respPDF
    }

    res.json(response);
    
}

module.exports = contentControllers;