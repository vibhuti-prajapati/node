const fs = require("node:fs");

let a = 100;

setImmediate(()=>{
    console.log("set immediate");
});
setTimeout(() => {
    console.log("timeout expired");
}, 0);

fs.readFile("../07/file.txt", "utf-8", (err, res) => {
  console.log("data of file = " + res);
});

function printA(){
    console.log("a = "+a);
}
printA();
console.log("end of the file");
