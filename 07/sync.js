const crypto = require("node:crypto");
const fs = require("node:fs");
const https = require("node:https");
// blocks the main thread
// esp the provided sync functions
console.log("start of sync.js");
let a = 90;
let b = 80;

const key = crypto.pbkdf2Sync("password1234", "salt", 5000000, 20, "sha512");
console.log("password key is created!");

// this will only run after the call stack for main thread is empty 
//even if its  a 0 milisecond  timer a call back func has to come through the callback queue

setTimeout(() => {
  console.log("callback is here!");
},0);

https.get("https://dummyjson.com/products/1", (res) => {
  res.on("data", () => {});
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

function multiply(a, b) {
  return a * b;
}
// let c= multiply();
let c = multiply(a, b);
console.log(c);

// async
crypto.pbkdf2("password1234", "salt", 5000000, 20, "sha512", (err, key) => {
  console.log("password key is created!");
  console.log(key);
});
