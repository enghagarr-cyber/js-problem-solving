let name = "Hagar";
let age = 20;

console.log("Hi " + name);

console.log("You are " + age + " years old");







let egp = Number(prompt("Enter amount in EGP"));

let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

console.log(egp + " EGP = " + usd.toFixed(2) + " USD, " + eur.toFixed(2) + " EUR, " + gbp.toFixed(2) + " GBP");








let num = Number(prompt("Enter a number"));

if (num % 2 == 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}








let hour = 14;

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}









 
 
 

let score1 = Number(prompt("Enter score 1"));
let score2 = Number(prompt("Enter score 2"));
let score3 = Number(prompt("Enter score 3"));

let average = (score1 + score2 + score3) / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}





 


 

    

let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));
let operator = prompt("Enter operator (+, -, *, /)");

if (operator == "+") {
    console.log(num1 + " + " + num2 + " = " + (num1 + num2));
} else if (operator == "-") {
    console.log(num1 + " - " + num2 + " = " + (num1 - num2));
} else if (operator == "*") {
    console.log(num1 + " * " + num2 + " = " + (num1 * num2));
} else if (operator == "/") {
    console.log(num1 + " / " + num2 + " = " + (num1 / num2));
} else {
    console.log("Invalid operator");
}









for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}












let factorial = 1;

for (let i = 5; i >= 1; i--) {
    factorial = factorial * i;
}

console.log(factorial);













let n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);
















