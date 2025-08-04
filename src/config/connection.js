const mongoose = require('mongoose');
require('dotenv').config();

const mongooseConnet = mongoose.connect(process.env.MONGO_URI, {
	useNewUrlParser: true,
	useUnifiedTopology: true
})
.then(() => { console.log('DB is connected'); })
.catch((err) => { console.log(err); });

module.exports = mongooseConnet;