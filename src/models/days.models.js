const mongoose = require('mongoose');
const { Schema } = mongoose;

const daySchema = Schema({
    date : { type : Date },
    day : { type : String },
    hourStart : { type : String },
    hourEnd : { type : String }
}, { versionKey: false });

module.exports = mongoose.model('day', daySchema);