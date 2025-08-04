module.exports = () => {
    let date = new Date()

    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();

    let nowDate;

    if (month < 10) {
        nowDate =  day + '-' + month + '-' + year;
    } else {
        nowDate = day + '-' + month + '-' + year;
    }

    return nowDate;
}