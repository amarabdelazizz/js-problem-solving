/* 
//1
var userName = window.prompt("Enter your name");
var age = window.Number(prompt("Enter your age"))

var birthyear = 2026 - age
console.log("Hello " + userName + "! you are " + age + " years old and you were born around " + birthyear); */

// ==============================================
//2
/* var EGP = window.Number(prompt("Enter amount in EGP"))

var USD = EGP/47.22
var EUR = EGP/54.35
var GBP = EGP/61.95

console.log(EGP + " EGP = $" + USD +" USD, " + "€" + EUR + " EUR, " + "£" + GBP + " GBP" ); */

// ==============================================
//3

/* var num = window.Number(prompt("Enter a number"))

if (num % 2 === 0) {

    console.log(num + " is even number");
    
} else {
    console.log(num + " is odd number");
}
 */

// ==============================================
//4


/* var hour = 18

if( hour >= 0 && hour<=11 ){
    console.log("Good morning!");
} else if(hour >= 12 && hour <= 17){
    console.log("Good afternoon!");
}else if( hour >=18 && hour <= 23){
    console.log("Good evening!");
}else{
    console.log("invalid hour!");  
} */

// ==============================================
//5


/* var score1 = Number(window.prompt("Enter first score"))
var score2 = Number(window.prompt("Enter second score"))
var score3 = Number(window.prompt("Enter third score"))

var avg = (score1 + score2 + score3) /3

if (avg >= 50) {
    console.log("Average: " + avg.toFixed(2) + ", status: pass");   
}else{
    console.log("Average: " + avg.toFixed(2) + ", status: fail"); 
} */

// ==============================================
//6
/* var num1 = Number(window.prompt("enter first number:"))
var num2 = Number(window.prompt("enter secound number:"))


console.log(" 10 + 5 = " + (num1 + num2));

console.log(" 20 / 4 = " + (num1 / num2));

console.log(" 7 * 3 = " + (num1 * num2)); */

// ==============================================

//7

/* var num = Number(window.prompt("enter a number:"))
var sum

for(var i = 1 ; i <= 10 ; i++){

    sum = num * i 
    console.log(num + " * " + i + " = " + sum);
} */


// ==============================================

//8

/* for(var i = 2 ; i <= 10 ; i += 2){
    console.log(i);
} */


// ==============================================

/* 
//9

var res = 1

for(var i = 1 ; i <= 5 ; i++){
    res = res * i
}

console.log(res); */

// ==============================================

//10

/*
 var i = 1

while(i * i <= 50 ){
    i++
}

console.log(i); */


// ==============================================
//11

/* 
var num1 = Number(window.prompt("enter first number "))
var num2 = Number(window.prompt("enter secound number"))

num1 = num1 + num2
num2 = num1 - num2
num1 = num1 - num2

console.log("After Swapping: "+ "num1 = " + num1 + "," + " num2 = " + num2 );
 */

// ==============================================
//12
/* 
var age = Number(window.prompt("Enter your age"))
var hasTicket = Number(window.prompt("status of ticket"))

if(age >= 18 || hasTicket === true){

    console.log("Access granted: " + true);
}else{
    console.log("Access granted: " + false);

}
 */

// ==============================================
//13
/* 
var num1 = Number(window.prompt("enter first number "))
var num2 = Number(window.prompt("enter secound number"))
var num3 = Number(window.prompt("enter third number"))

if(num1 > num2 && num1 > num3){
    console.log( "Largest number is: " + num1);
}else if (num2 > num1 && num2 > num3){
    console.log( "Largest number is: " + num2);
}else{
    console.log( "Largest number is: " + num3);
}
 */

// ==============================================
//14
/* 
var hours = Number(prompt("Enter working hours"));
var rate = Number(prompt("Enter hourly rate"));

var regular;
var overtime;
var total;

if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
} else {
    regular = hours * rate;
    overtime = 0;
}

total = regular + overtime;

console.log("Regular: $" + regular);
console.log("Overtime: $" + overtime);
console.log("Total: $" + total); 
*/

// ==============================================
//15
/* var weight = Number(prompt("Enter your weight"));
var height = Number(prompt("Enter your height"));

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);

 */
// ==============================================
//16
/* 
var amount = Number(prompt("Enter purchase amount"));

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var final = amount + tax - discount;

console.log("Subtotal: $" + amount);
console.log("Tax: $" + tax);
console.log("Discount: $" + discount);
console.log("Final: $" + final); */


// ==============================================
//17
/* 
var currentBalance = 500;

var operation = Number(prompt(
    "1: Balance, 2: Withdraw, 3: Deposit"
));

var amount;

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;

    case 2:
        amount = Number(prompt("Enter withdrawal amount"));

        if (amount > 0 && amount <= currentBalance) {
            currentBalance = currentBalance - amount;

            console.log("Withdrew $" + amount +
                ". New balance: $" + currentBalance);
        } else {
            console.log("Invalid amount or insufficient balance");
        }
        break;

    case 3:
        amount = Number(prompt("Enter deposit amount"));

        if (amount > 0) {
            currentBalance = currentBalance + amount;

            console.log("Deposited $" + amount +
                ". New balance: $" + currentBalance);
        } else {
            console.log("Invalid amount");
        }
        break;

    default:
        console.log("Invalid operation");
}
 */

// ==============================================
//18
/* 
for (var i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");

    } else if (i % 3 === 0) {
        console.log("Fizz");

    } else if (i % 5 === 0) {
        console.log("Buzz");

    } else {
        console.log(i);
    }
}
 */

// ==============================================
//19
/* 
var rows = Number(prompt("Enter number of rows"));

for (var i = 1; i <= rows; i++) {

    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars = stars + "*";
    }

    console.log(stars);
}
 */
// ==============================================
//20
/* 
var num = prompt("Enter a number");

var sum = 0;

for (var i = 0; i < num.length; i++) {

    sum = sum + Number(num[i]);

}

console.log("Sum of digits: " + sum);
 */



























