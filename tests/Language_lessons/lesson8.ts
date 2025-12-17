// Declarative function
// Can be called at any time before declaration / defintion - see below



helloOne();

function helloOne(){

    console.log("Hello One !")
}



// Anonymous function
// Can not be called before definition/ declaration - to demo call this function before defining like above

var helloTwo = function(){
    console.log("Hello Two !")
}

helloTwo();

// ES6 function OR arrow function
// Can not be called before definition/ declaration - to demo call this function before defining like above
var helloThree = ()=>{
    console.log("Hello Three !")
}

helloThree()


// function with arguments

function printName(name : string, age: number){
    console.log(`My name is : ${name} and I am ${age} years old`)
}
printName("Rinky", 16)

function multiplyByTwo(number : number){
    return number ** 2
}

var myMultiplication = multiplyByTwo(10)
console.log(`Result of Multiplication is : ${myMultiplication}`)

// import function created in helpers folder
import {printAge} from '../../helpers/printHelpers'
printAge(16)

// for importing everything and then call the function defined in the helper file
import * as helper from '../../helpers/printHelpers'
helper.printAge(10)



