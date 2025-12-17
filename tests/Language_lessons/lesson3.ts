// objects
var customer = {
firstName : 'Lal',
lastName : 'Singh'

}

console.log(customer)
console.log(customer.firstName)
console.log(customer.lastName)

console.log(customer["firstName"])
console.log(customer["lastName"])

// Assignment or modification

customer.firstName = "Peelu"
customer["lastName"]= "Chadda"
console.log(`The name of the customer is ${customer.firstName} ${customer['lastName']}`)

// arrays   // index starts from 0 like other languages
var car = ["Volvo", "Toyota", "Tesla"]
console.log("The name of the car is : " + car[0])
console.log(`${car[0]} is better than ${car[1]} but costlier than ${car[2]}`)
car[2] = "BMW"
console.log(`${car[0]} is better than ${car[1]} but costlier than ${car[2]}`)
console.log(car[0]+" is better than "+car[1]+" but costlier than "+car[2])
