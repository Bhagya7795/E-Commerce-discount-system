// Task 1: E-Commerce Discount System
{
    function calculateDiscount(product, price) {
        let discount = price > 1000 ? 0.20 : 0.10;
        let finalPrice = price - (price * discount);
        console.log(`Product: ${product}\nFinal Price: ${finalPrice}`);
        return finalPrice;
    }
    calculateDiscount("Shoes", 2000);
}

// Task 2: Order Processing using Callback
{
    const orderSuccess = () => console.log("Order delivered");
    
    const payment = (amount, callback) => {
        console.log(`Payment of ${amount} successful`);
        callback();
    };

    const placeOrder = (callback) => {
        console.log("Order placed");
        payment(500, callback);
    };

    placeOrder(orderSuccess);
}

// Task 3: Employee Data Loop System
{
    let employees = [
        {name: "Navi", salary: 50000},
        {name: "John", salary: 70000}
    ];

    employees.forEach(emp => {
        let type = emp.salary > 60000 ? "High Salary" : "Normal Salary";
        console.log(`${emp.name}: ${type}`);
    });
}

// Task 4: Login Attempts (While Loop)
{
    let attempts = 1;
    let maxAttempts = 3;
    let correctPass = "1234";
    let userInput = "1234"; // Simulated input

    while (attempts <= maxAttempts) {
        console.log(`Attempt ${attempts}`);
        if (userInput === correctPass) {
            console.log("Login success");
            break;
        }
        attempts++;
    }
}

// Task 5: Coupon Generator (Generator Function)
{
    function* offerGenerator() {
        yield "10% OFF";
        yield "20% OFF";
        yield "Free Delivery";
        yield "Cashback";
    }

    const gen = offerGenerator();
    console.log(gen.next().value); // Click 1
    console.log(gen.next().value); // Click 2
}
// Task 6: Shopping Cart Total (for...of)
{
    let cart = [100, 200, 300, 400];
    let total = 0;
    for (let price of cart) {
        total += price;
    }
    console.log(`Total Bill: ${total}`);
}

// Task 7: User Profile System (for...in)
{
    let user = { name: "Navi", role: "Developer", location: "India" };
    for (let key in user) {
        console.log(`${key} : ${user[key]}`);
    }
}

// Task 8: Factory Pattern
{
    const createPhone = () => "Phone";
    const createBattery = () => "Battery";
    const createCharger = () => "Charger";

    console.log(`Your Order: ${createPhone()} + ${createBattery()} + ${createCharger()}`);
}

// Task 9: College Form (Default Values)
{
    function collegeForm(name, department = "Not Assigned") {
        console.log(`Name: ${name}, Dept: ${department}`);
    }
    collegeForm("Bhagya");
}

// Task 10: Currying - EMI Calculator
{
    const emi = (P) => (R) => (T) => (P * R * T) / 100;
    console.log("EMI: " + emi(10000)(2)(12));
}
// Task 11: Even/Odd Analyzer
{
    for (let i = 1; i <= 10; i++) {
        console.log(`${i} -> ${i % 2 === 0 ? "Even" : "Odd"}`);
    }
}

// Task 12: Function Scope Debugging
// var: Function-scoped (leaks out of blocks like 'if' or 'for')
// let/const: Block-scoped (contained within '{}')

// Task 13: Real-Time Alert System (IIFE)
(function() {
    console.log("🔥 Flash Sale: 50% OFF on Shirts");
})();

// Task 14: Marks Calculator with Return
{
    function calculateMarks(a, b, c) {
        let total = a + b + c;
        return { total, avg: total / 3 };
    }
    const result = calculateMarks(80, 90, 70);
    console.log(`Total: ${result.total}, Average: ${result.avg}`);
}

// Task 15: Retry Offer System (Generator + Condition)
{
    function* retryOffers() {
        yield "10% OFF";
        yield "20% OFF";
    }
    const offers = retryOffers();
    
    function getOffer() {
        let res = offers.next();
    }
    getOffer(); getOffer(); getOffer();
}