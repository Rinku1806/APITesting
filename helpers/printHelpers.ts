export function printAge(age: number) {
    console.log(age)

}


 class CustomerDetails {
/** This method will print lastname @param {string} firstName */
    printFirstName(firstName : string) {
        console.log(firstName)
    }

/** This method will print lastname @param {string} lastName */
        printLastName(lastName : string) {
        console.log(lastName)
    }

}

export const customerDetails = new CustomerDetails()