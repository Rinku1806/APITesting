// Declarative function
// Can be called at any time before declaration / defintion - see below
helloOne();
function helloOne() {
    console.log("Hello One !");
}
// Anonymous function
// Can not be called before definition/ declaration - to demo call this function before defining like above
var helloTwo = function () {
    console.log("Hello Two !");
};
helloTwo();
// ES6 function OR arrow function
// Can not be called before definition/ declaration - to demo call this function before defining like above
var helloThree = function () {
    console.log("Hello Three !");
};
helloThree();
// function with arguments
function printName(name, age) {
    console.log("My name is : ".concat(name, " and I am ").concat(age, " years old"));
}
printName("Rinky", 16);
function multiplyByTwo(number) {
    return Math.pow(number, 2);
}
var myMultiplication = multiplyByTwo(10);
console.log("Result of Multiplication is : ".concat(myMultiplication));
