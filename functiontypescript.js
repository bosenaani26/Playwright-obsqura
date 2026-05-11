"use strict";
function greet() {
    console.log("hello bosena");
}
greet();
function addition(a, b) {
    console.log(a + b);
}
addition(2, 3);
function substraction(x, y) {
    return x - y;
}
console.log(substraction(10, 3));
function throwerror(message) {
    throw new Error(message);
}
throwerror("something went wrong");
