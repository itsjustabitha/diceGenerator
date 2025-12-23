function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function testMyDice() {
    let result = rollDice(6);
    
    // Check: Is the result between 1 and 6?
    if (result >= 1 && result <= 6) {
        console.log("It works!");
    } else {
        console.log("Something is wrong.");
    }
}

testMyDice();

console.log("D6 Roll:", rollDice(6));
console.log("D10 Roll:", rollDice(10));
console.log("D20 Roll:", rollDice(20));

// 1. Select the elements from HTML
const rollBtn = document.getElementById("rollBtn");
const diceType = document.getElementById("dice");
const resultDisplay = document.getElementById("resultDisplay");

// 2. Wait and listen for a click on the button
rollBtn.addEventListener("click", function() {
    // Get the value from the dropdown (6 or 10)

    let selectedSides = Number(diceType.value);
    
    // Run dice function
    let rollResult = rollDice(selectedSides);
    
    // Update the screen!
    resultDisplay.innerText = "Result: " + rollResult;
});