'use strict'

// console.log(document.querySelector(".header").textContent);
// console.log(document.querySelector(".score--2").textContent)
// displayMessage() = 'Too Low!'
// console.log(displayMessage())
// console.log(document.querySelector(".game-container").value)
// document.querySelector(".game-container").value = 23
// console.log(document.querySelector(".game-container").value);

let secretNum = Math.trunc(Math.random()*20) + 1
let score = 20
let highscore = 0

const displayMessage = function(message) {
    document.querySelector(".lets-start").textContent = message
}
document.querySelector('.check--btn').addEventListener ("click", function () {
    const container = Number(document.querySelector(".game-container").value)
    if (!container) {
        displayMessage("No number!")
    }else if (container === secretNum) {
        displayMessage("Correct Number!")
        if (score > highscore) {
            highscore = score
            document.querySelector(".s0").textContent = highscore
        }
        document.querySelector(".lets-start").sty
    } else if (container !== secretNum) {
         if (score > 1) {
            displayMessage(container > secretNum ? "Too High!" : "Too Low!")
            score--
            document.querySelector(".s20").textContent = score
    }} else {
            displayMessage("You Lost The Game!")
            document.querySelector(".s20").textContent = 0
    }}
)

document.querySelector('.again').addEventListener ("click", function () {
    secretNum = Math.trunc(Math.random()*20) + 1
    score = 20
    document.querySelector(".s20").textContent = score
    displayMessage("Ready? Let's start!")
    document.querySelector(".game-container").value = ''
})