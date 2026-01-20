// does not block the main thread 
const fs = require("node:fs");
const https = require("node:https");
console.log("start of async.js");
let a = 90;
let b = 80;

function multiply(a, b) {
  return a * b;
}

https.get("https://dummyjson.com/products/1", (res) => {
  res.on("data", () =>{});
  res.on("end", () => {
    console.log("api call is here !");
  });
});

fs.readFile("./file.txt", "utf-8", (err, res) => {
  console.log("data of file = " + res);
});

setTimeout(() => {
  console.log("callback is here!");
}, 5000);

// let c= multiply();
let c = multiply(a, b);
console.log(c);
