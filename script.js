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
        humanScore++;
        return;
    };
    const computerWon = function() {
        console.log("computer won! computer score +1");
        computerScore++;
        return;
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

function playGame() {
    for (let i = 1; i <= 5; i++) {
        const humanChoice = getHumanChoice().toLowerCase();
        const computerChoice = getComputerChoice().toLowerCase();

        playRound(humanChoice, computerChoice);
        console.log({
            human: humanScore,
            computer: computerScore
        });
    }

    if (humanScore < computerScore) {
        console.log("Game is over... computer wins!");
    } else {
        console.log("Game is over... human wins!");
    }

    return humanscore = 0, computerScore = 0;
}

playGame()