const removeFromArray = function(items, ...args) {
    let newArray = items.filter(item => !args.includes(item));
    console.log(newArray);
    return newArray;
    }

// Do not edit below this line
module.exports = removeFromArray;
