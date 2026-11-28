let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);









{
    let age = Number(prompt("Enter your age"));
    let hasTicket = prompt("Do you have a ticket? (yes/no)");

    let access = age >= 18 || hasTicket == "yes";

    console.log("Access granted: " + access);
}















{
    let hours = Number(prompt("Enter hours worked"));
    let rate = Number(prompt("Enter hourly rate"));

    let regular = 40 * rate;
    let overtime = 0;

    if (hours > 40) {
        overtime = (hours - 40) * rate * 1.5;
    } else {
        regular = hours * rate;
    }

    let total = regular + overtime;

    console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
}

















{
    let weight = Number(prompt("Enter weight in kg"));
    let height = Number(prompt("Enter height in meters"));

    let bmi = weight / (height * height);

    if (bmi < 18.5) {
        console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
    } else if (bmi < 25) {
        console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
    } else if (bmi < 30) {
        console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
    } else {
        console.log("BMI: " + bmi.toFixed(2) + " - Obese");
    }
}








