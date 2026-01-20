const fs = require("node:fs");
setImmediate(()=>{
    console.log("set immediate");
});
setTimeout(() => {
    console.log("timeout expired");
}, 0);

Promise.resolve("promise resolved!").then(console.log);

process.nextTick(()=>{
    process.nextTick(()=>{
        console.log("inner next tick"); 
        Promise.resolve("promise 3 resolved!").then(console.log);
    });
    Promise.resolve("promise 2 resolved").then(console.log)
    console.log("NEXT TICK sync");
    
});
async function foo() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}

foo();
console.log("C");

// i/o tasks take time 
fs.readFile("../07/file.txt", "utf-8", (err, res) => {
  console.log("data of file = " + res);
});
console.log("end of the file");
