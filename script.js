function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "scissors";
    } else {
        return "paper";
    }
}

let humanScore = 0;
let computerScore = 0;

const humanDisplay = document.createElement('p');
humanDisplay.textContent = `human: 0`;

const computerDisplay = document.createElement('p');
computerDisplay.textContent = `computer 0`;

const div = document.querySelector('div');
div.appendChild(humanDisplay);
div.appendChild(computerDisplay);

function updateScore() {
    humanDisplay.textContent = `human: ${humanScore}`;
    computerDisplay.textContent = `computer: ${computerScore}`;
}


function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        alert("Draw!");
    } else if(
        (humanChoice === "rock" && computerChoice === "paper") || 
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        computerScore++;
        alert('Computer won! Computer score +1');
    } else {
        humanScore++;
        alert('Human won! Human score +1');
    }

    updateScore();
    
    if (humanScore === 5 || computerScore === 5) {
        const winner = humanScore === 5 ? 'Human' : 'computer';

        alert(`${winner} won!\nFinal score: human: ${humanScore}, computer: ${computerScore}\nScores reset`);

        humanScore = 0;
        computerScore = 0;
        updateScore();
    }
}

const rock = document.querySelector('#rock-btn');
rock.addEventListener('click', () => playRound('rock', getComputerChoice()));

const paper = document.querySelector('#paper-btn');
paper.addEventListener('click', () => playRound('paper', getComputerChoice()));

const scissors = document.querySelector('#scissors-btn');
scissors.addEventListener('click', () => playRound('scissors', getComputerChoice()));