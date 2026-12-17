const removeFromArray = function(items) {
    console.log(items);
    items.splice(2, 1);
    console.log((items));
    return items;
}

const arrNew = removeFromArray([1, 2, 3, 4], 3);
// Do not edit below this line
module.exports = removeFromArray;
