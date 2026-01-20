// const obj=require('./sum.js');

// console.log(obj.sum(2,2));
// console.log(obj.x);

const {sum} =require('./calculate/Index');  
// the names of the variable and functions have to be the same between modules or you will just get error or undefined
console.log(sum(2,2));



