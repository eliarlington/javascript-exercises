const leapYears = function(year) {
    if (year % 400 === 0 || (year % 4 === 0 && (year % 100 != 0))) {
        const result = true;
        return result;
    }
    else {
        const result = false;
        return result;
    }
};
// Do not edit below this line
module.exports = leapYears;
