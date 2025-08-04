exports.response = (code, message, data) => {
    var json;
    if ( code === 200 ) {
        if (data) {
            json = {
                status : true,
                message : message,
                data : data,
                code : 200
            }
        } else {
            json = {
                status : true,
                message : message,
                data : {},
                code : 200
            }
        }
    } else {
        json = {
            status : false,
            message : message,
            data : {},
            code : code
        }
    }
    return json;
}