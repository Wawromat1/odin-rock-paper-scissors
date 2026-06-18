function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "Rock";
    } else if (randomNumber === 1) {
        return "Scissors";
    } else {
        return "Paper";
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, Scissors?");

    return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    const humanWon = function() {
        console.log("human won! human score +1");
        return humanScore + 1;
    };
    const computerWon = function() {
        console.log("computer won! computer score +1");
        return computerScore + 1;
    };

    if (humanChoice === computerChoice) {
        console.log("Draw!");
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        computerWon();
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanWon();
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanWon();
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerWon();
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerWon();
    } else if (humanChoice === "scissors" && computersChoice === "paper") {
        humanWon();
    } else {
        throw new Error("invalid input... something went wrong");
    }
}

const humanChoice = getHumanChoice().toLowerCase();
const computerChoice = getComputerChoice().toLowerCase();