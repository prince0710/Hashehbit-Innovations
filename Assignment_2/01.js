
// 1. Write code to display from 1 to 100 but just even numbers.

for(var i = 1; i <= 100; i++) {
    if(i % 2 == 0){
        console.log(i);
    }
}



// 2. Write a function to calculate which can add, subtract, multiply and divide two numbers. Use switch inside function.
console.log("_______________________________");
function calculate(num1, num2, operator){
    let result;

    switch(operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if(num2 == 0){
                console.log("Error division by zero");
            }
            result = num1 / num2;
            break;

        default:
            result = "invalid operator";
    }
    return result;

}

    console.log(calculate(5,6, "+"));
    console.log(calculate(5,6, "-"));
    console.log(calculate(5,6, "*"));
    console.log(calculate(5,6, "/"));
    console.log(calculate(5,6, "?"));



// 3. You need to write a function findTax() that takes a number type variable as an argument which is the salary of a person. You need to calculate the tax amount on his salary by using the Js switch control flow. The tax rates are given below.
// if 500000 >= salary > 0 then 0% tax on the entire salary.
// If 1000000 >= salary > 500000 then 10% tax on the entire salary.
// If 1500000 >= salary > 1000000 then 20% tax on the entire salary.
// If the salary > 1500000 then 30% tax on the entire salary.

console.log("_______________________________");

function findTax(num) {
    let tax;

    switch(true) {
        case (num > 0 && num <= 500000): 
            tax = 0;
            break;

        case (num > 500000 && num <= 1000000):
            tax = 0.1 * num;
            break;

        case (num > 1000000 && num <= 1500000):
            tax = 0.2 * num;
            break;

        case (num > 1500000):
            tax = 0.3 * num;
            break;

        default:
            tax = "invalid amount";
    }
    return tax;
}

console.log(findTax(256314));
console.log(findTax(700058));
console.log(findTax(1258925));
console.log(findTax(2500000));
console.log(findTax(-256314));




// 4. Write a function to perform this. You are given two numbers n1 and n2. You need to find the sum of the products of their corresponding digits. So, for a number n1= 6 and n2 = 34, you'll do (6*4)+(0*3) = 24.
console.log("_______________________________");

function sumOfProducts(n1, n2) {
    let sum = 0;

    while (n1 > 0 || n2 > 0) {
        let a = n1 % 10;
        let b = n2 % 10;

        sum = sum + a * b;

        n1 = Math.floor(n1 / 10); // remove last digit
        n2 = Math.floor(n2 / 10);
    }

    return sum;
}

console.log(sumOfProducts(6, 34));
console.log(sumOfProducts(123, 456));
console.log(sumOfProducts(85, 123));
console.log(sumOfProducts(99, 99));