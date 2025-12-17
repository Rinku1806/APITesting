//1. Hello World
console.log("Hello World!")

// Variables
// "var" and "let" both can be use but internal functionality wise they are different though
var firstName = "John"
let lastName = "Smith"

console.log(firstName);
console.log(lastName);

var age, dob, sex;
age = 5
sex = "Male"
console.log(age);
// Change the variable value later
age = 6
console.log(age);

// Constants are provided with "const". We can not change the constant value later on in the program 
// and value must be assigned as soon as it is declared
const occupation = "Engineer";
console.log(occupation)

// data types - five primitive data types
var middleName = "Kumar"                // string
var ageOfBrother = 41                   // integer
var IsHeMarried = false                 // boolean
var yearsInMarriage = null              // null i.e. no value
var numberOfCars = undefined            // undefined -we can't technically use this variable if is undefined

console.log(middleName, ageOfBrother, IsHeMarried, yearsInMarriage, numberOfCars)

