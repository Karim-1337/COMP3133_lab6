class Customer {
    firstName: string;
    lastName: string;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    greeter() {
        console.log("Hello, " + this.firstName + " " + this.lastName);
    }

    getFullName(): string {
        return this.firstName + " " + this.lastName;
    }
}

let customer = new Customer("John", "Smith");
customer.greeter();
