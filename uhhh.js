let num1 = prompt("Input your first number!");
num1 = Number(num1);
let num2 = prompt("Input your second number!");
num2 = Number(num2);

document.getElementById("numbers").innerHTML = "Your numbers are " + num1 + " and " + num2;
document.getElementById("sum").innerHTML = "The sum of " + num1 + " and " + num2 + " is " + (num1 + num2);
document.getElementById("power").innerHTML = num1 + " raised to the power of " + num2 + " is " + Math.pow(num1, num2);
document.getElementById("trunc").innerHTML = "The truncated value of " + num1 + " divided by " + num2 + " is " + Math.trunc(num1 / num2);
document.getElementById("floor").innerHTML = "The floor value of " + num1 + " divided by " + num2 + " is " + Math.floor(num1 / num2);
        
function findLetter() {
    let str = "wordy";
    let letter = prompt("Enter a letter!")
    for (let i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            alert("The letter " + letter + " exists in the mystery word! It can be found at index [" + i + "]. IF you wanna know how many more letters are in the word, it has a length of " + str.length + " letters!");
            return;
        }
    }
    alert("The letter " + letter + " does not exist in the secret word!");
}

function findName() {
    let name = prompt("What's your name then?")
    document.getElementById("name").innerHTML = "Your name is " + name.toUpperCase() + ".";
}