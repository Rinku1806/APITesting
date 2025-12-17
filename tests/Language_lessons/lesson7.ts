// Loops

var array = ["volvo", "tesla", "toyota", "camry"]

for (let index = 0; index < array.length; index++) {
    const element = array[index];
    console.log(`This time the car will win is ${element}`)

}


// another form - which won't support break in between like other forms wil go through all the elements

array.forEach(element => {
    console.log(element)   
});


console.log("---------------------------------")
// Another form of for loop
for (let car of array) {
    console.log(car)
     if (car == "tesla") {
        break
    }
}


hour =0
while(hour < 5){
    console.log(`hour now is : ${hour}`)
    if (++hour == 5){
        console.log("That's All")
    }

}