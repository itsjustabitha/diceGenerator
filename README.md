# diceGenerator
Lab Exercise 8 SLIDE 133 + 134
I've been hired by devsInc to create a landing page for their new project. 
They want to support people playing tabletop games from home and require a Dice Generator.

--------------------------------------------

Features:
- The user should be able to choose different dice, such as a D6 or a D10 (number of faces).
- The user should be able to roll their chosen dice to see the random outcome.
- You have been hired by devsInc to create a landing page for their new project.

- They want to support people playing tabletop games from home and require a Dice Generator.
- Define on paper, all the user stories (functionalities) you will need for this page.
- Make a simple storyboard of the user using the system.
- Create a GitHub repository for the project.
- Clone the project locally
- Work on the project creating 2 branches, one for the UI, and one for rolling the dice, committing and merging when completed.
- Create the roll dice function by passing an argument, in order to reutilize the same function multiple times
- Write unit tests for the roll dice function.
- When complete, push the content to your GitHub repository.

--------------------------------------------
Story 1: As a player, I want to select a D6 or D10 from a dropdown so I can play different types of tabletop games.

Story 2: As a player, I want to click a "Roll" button so I can see a random result.

Story 3: As a player, I want to see the result clearly displayed on the screen so I know the outcome of my turn.
--------------------------------------------
featureui (HTML/CSS nav/footer/button)
featurelogic (JavaScript rollDice function)



--------------------------------------------
REFERENCES: 
https://gist.github.com/jwygralak67/a7c6844bb175916287c6f780eecca549
https://youtu.be/M3InbHr0WAc?si=1-5z2xrUHF3fhiPs // got complicated very quickly.
https://medium.com/@abdussalampopsy/how-i-made-a-dice-game-with-html-css-javascript-dom-javascript-diaries-c4d5eb7d9b6c
https://jsdoc.app/tags-param

--------------------------------------------
In this section, I’m breaking down my JavaScript code line by line to explain the logic behind my Dice Generator. I’ve structured this to show how I built the "math engine," how I verified it worked, and how I connected it to the user interface.

1. The Dice Engine (The Math)
This is the core function that calculates the random roll.

JavaScript

function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}
function rollDice(sides): I created a reusable function that takes one "input" called sides. This allows the same code to work for a D6, D10, or D20.

Math.random(): This generates a random decimal between 0 and 0.99.

* sides: I multiply that decimal by the number of sides (e.g., 6). This gives me a range like 0 to 5.99.

Math.floor(...): This "rounds down" the number to a whole integer (0, 1, 2, 3, 4, or 5).

+ 1: Since dice don't have a zero, I add 1 to shift the range so it becomes 1 through 6.

2. The Unit Test (Quality Control)
Before connecting the UI, I wrote a test to make sure my math logic was actually correct.

JavaScript

function testMyDice() {
    let result = rollDice(6);
    
    if (result >= 1 && result <= 6) {
        console.log("It works!");
    } else {
        console.log("Something is wrong.");
    }
}
testMyDice();
let result = rollDice(6): I run my function once and store the answer in a variable.

if (result >= 1 && result <= 6): I'm asking the computer a "Yes/No" question: "Is this number between 1 and 6?"

console.log("It works!"): If the answer is yes, I see a success message in my browser console.

testMyDice(): I actually have to call the function name for the test to run.

3. Selecting the HTML Elements
To make the page interactive, JavaScript needs to "grab" the parts of my HTML.

JavaScript

const rollBtn = document.getElementById("rollBtn");
const diceType = document.getElementById("dice");
const resultDisplay = document.getElementById("resultDisplay");
document.getElementById: This is how I tell JavaScript to find a specific tag in my HTML using the id I gave it.

const: I use const (constant) because these elements (the button, the dropdown, the text) aren't going to change into something else while the page is open.

4. The Event Listener (The Interaction)
This part tells the computer to wait for me to do something.

JavaScript

rollBtn.addEventListener("click", function() {
    let selectedSides = Number(diceType.value);
    let rollResult = rollDice(selectedSides);
    resultDisplay.innerText = "Result: " + rollResult;
});
addEventListener("click", ...): This is like a tripwire. It sits and waits until I click the button, then it starts the code inside the curly brackets {}.

Number(diceType.value): I look at the dropdown menu to see what the user picked. Since HTML sends this as "text," I use Number() to turn it into a real number so I can do math with it.

let rollResult = rollDice(selectedSides): I send that number (6, 10, or 20) into my "Engine" at the top of the script.

resultDisplay.innerText: Finally, I tell the computer to change the text on my screen to show the "Result: " plus the random number we just generated.

Why I did it this way:
By separating the math (rollDice) from the display (innerText), I made my code much cleaner. If I want to change how the dice look later, I don't have to touch the math. If I want to add more dice types, I just update the HTML dropdown, and the JavaScript handles the rest automatically!