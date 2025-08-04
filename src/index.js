const express = require('express');
const app = express();
const cors = require('cors');

//Required
const morgan = require('morgan');
const routes = require('./config/routes');

// Connection
require('./config/connection');

// Config
app.set('PORT', process.env.PORT || 4000);
app.use(express.urlencoded({ extended : false }));
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Request-Method');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.header('Allow', 'GET, POST, OPTIONS, PUT, DELETE');
    next();
});

// Routes
app.use('/api',routes(express()));

// Server listen
app.listen(app.get('PORT'), () => {
	console.log('Server on port ' + app.get('PORT'));
});