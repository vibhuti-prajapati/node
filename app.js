console.log(global);

// printd {} an empty object 
console.log(this);

// in node this != global object 
console.log(this===global);

// since there different keywords to refer to the global object in different runtimes and frameworks 
// a standard identifier name was created - globalThis
console.log(globalThis); // works everywhere javascript is executed 
