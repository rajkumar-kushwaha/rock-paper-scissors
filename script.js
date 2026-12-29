function getComputerChoice() {
  const x = Math.floor(Math.random() * 3) + 1;
  if (x === 1) return "rock";
  else if (x === 2) return "paper";
  else return "scissors";
}

function getHumanChoice() {
  const choice = prompt("Write down your choice: ");
  return choice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
      console.log(`Match is tie!, you both chooses same option`);
    } else if (computerChoice === "rock" && humanChoice === "paper") {
      console.log(`You won!, ${humanChoice} beats ${computerChoice}`);
      humanScore++;
    } else if (computerChoice === "paper" && humanChoice === "scissors") {
      console.log(`You won!, ${humanChoice} beats ${computerChoice}`);
      humanScore++;
    } else if (computerChoice === "scissors" && humanChoice === "rock") {
      console.log(`You won!, ${humanChoice} beats ${computerChoice}`);
      humanScore++;
    } else {
      console.log(`You lose!, ${computerChoice} beats ${humanChoice}`);
      computerScore++;
    }
  }

  for (let i = 0; i < 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
    console.log(humanSelection);
    console.log(computerSelection);
    console.log(
      `Human score is ${humanScore}, computer score is ${computerScore}`,
    );
  }

  if (humanScore === computerScore) {
    console.log("Match result: Tie!");
  } else if (humanScore > computerScore) {
    console.log("Match result: You won!");
  } else {
    console.log("Match result: You lose!");
  }
  console.log(`Your score: ${humanScore}, Computer score: ${computerScore}`);
}

playGame();
