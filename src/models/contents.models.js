const mongoose = require('mongoose');
const { Schema } = mongoose;

const contentSchema = Schema({
    dayId : { type: Schema.ObjectId, ref : 'day' },
    playlistId : { type : Schema.ObjectId, ref : 'playlist' },
    slotId : { type : String },
    nameSlot : { type : String },
    contentId : { type : String },
    nameContent : { type : String },
    clientId : { type : String },
    nameClient : { type : String },
    count : { type : Number }
}, { versionKey: false });

module.exports = mongoose.model('content', contentSchema);