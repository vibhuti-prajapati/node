
let x=10;
function sum(a,b){
    return a+b;
}
// module.exports={
//     sum : sum,
//     x:x,
// };  
console.log(module.exports);
// module.exports={x,sum};

module.exports.sum=sum;
module.exports.x=x;
