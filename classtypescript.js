"use strict";
class TypescritSample {
    name;
    constructor(name) {
        this.name = name;
    }
    greet() {
        return "hello" + this.name;
    }
}
const obj = new TypescritSample("Welcome");
const result = obj.greet();
console.log(result);
