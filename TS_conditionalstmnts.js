"use strict";
console.log("*****IF***** ");
let age = 20;
if (age >= 18) {
    console.log("eligible to vote");
}
console.log("*****IF else***** ");
let age1 = 20;
if (age >= 18) {
    console.log("eligible to vote");
}
else {
    console.log("Not eligible to vote");
}
console.log("*****SWITCH***** ");
let day = 1;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("invalid data");
        break;
}
console.log("****if else if else****");
let d = 3;
if (d > 20) {
    console.log("D is positive");
}
else if (d < 20) {
    console.log("D is Negative");
}
else {
    console.log("D is zero");
}
