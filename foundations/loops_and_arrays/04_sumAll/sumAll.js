const sumAll = function(num1, num2) {
    if (num1 <= 0 || num2 <= 0) {
        const result = String("ERROR");
        return result;
    }
    else {
        const arr = [num1, num2];
        arr.sort((num1, num2) => num1 - num2);

        let finalArray = [];
        for (let i = arr[0]; i <= arr.at(-1); i++) {
            finalArray.push(i);
        }
        
        console.log(finalArray)
        const result = finalArray.reduce((total, num) => {
            return total + num;
            }, 0)
            return result;
    }
};
// Do not edit below this line
module.exports = sumAll;
