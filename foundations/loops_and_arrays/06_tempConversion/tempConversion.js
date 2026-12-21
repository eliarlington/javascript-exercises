const convertToCelsius = function(num) {
const toCelsius = (num - 32) * 5/9;
const result = toCelsius.toFixed(1);
console.log(typeof toCelsius + " " + result)
return Number(result);
};

const convertToFahrenheit = function(num) {
const toFahrenheit = (num * 9/5 + 32);
const result = toFahrenheit.toFixed(1);
console.log(typeof toFahrenheit + " " + result)
return Number(result);
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
