var numbers;
for (numbers=1; numbers <= 10; numbers = numbers+1) 
console.log(numbers);

var a1 = 50;
var a2 = 2;
let variable = a1 / a2;
if (variable >= 10) {
    console.log("selamat anda benar");
} else {
    console.log("silahkan coba lagi");
}

// Wrong example
var a1 = 50;
var a2 = 2;
let variable1 = a1 / a2;
if (variable1 <= 10) {
    console.log("Congrats You Correct");
} else {
    console.log("Try Again");
}

// Looping for Array
var animals = ["cat", "dog", "lion", "zebra", "bird", "fish", "elephant", "monkey"]
for (var i = 0; i < animals.length; i++) {
    console.log("I have a animals:" + animals[i]);
}

// Using Break 
let number = 0;
while (number < 10) {
    if (number === 3) {
        break;
    }
    console.log(number);
    number++; 
}