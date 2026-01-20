// a = 100
// end of the file
// next tick
// promise resolved!
// timeout expired
// set immediate
// data of file = meow meow meow meow

const { log } = require("node:console");
const fs = require("node:fs");

let a = 100;

setImmediate(()=>{
    console.log("set immediate");
});
setTimeout(() => {
    console.log("timeout expired");
}, 0);

Promise.resolve("promise resolved!").then(console.log);
process.nextTick(()=>{
    console.log("next tick ");
})
// i/o tasks take time 
fs.readFile("../07/file.txt", "utf-8", (err, res) => {
  console.log("data of file = " + res);
});

function printA(){
    console.log("a = "+a);
}
printA();
console.log("end of the file");
