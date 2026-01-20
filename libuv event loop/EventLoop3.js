// a = 100
// end of the file
// next tick 
// promise resolved!
// timeout expired
// set immediate
// 2nd next tick 
// 2nd setImnmediate
// 2nd timer expired
// 3rd timer expired 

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
fs.readFile("../07/file.txt", "utf-8", () => {
    setTimeout(() => {
        console.log("2nd timer expired");
    }, 0); 
    setTimeout(() => {
    console.log("3rd timer expired ");
    }, 3000);

    setImmediate(()=>{
        console.log("2nd setImnmediate");
    });

    process.nextTick(()=>{
        console.log("2nd next tick ");
    })
});

function printA(){
    console.log("a = "+a);
}
printA();
console.log("end of the file");
