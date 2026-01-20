//to run two modules together 
require('./sum.js');
console.log("running abc.js");
sum(2,4); // ERROR because functions are not available between modules and files by using require()
  