let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let randomNumber = Math.random();
    let computerChoice = null;

    if (randomNumber <= 0.33){
        computerChoice = "rock";
    } else if (randomNumber > 0.33 && randomNumber <= 0.66) {
        computerChoice = "scissors";
    } else {
        computerChoice = "paper";
    }
        
    return computerChoice;
}

// console.log(getComputerChoice());

function getHumanChoice(){
    let humanChoice = prompt("rock, paper, scissors?");
    return humanChoice;
}

// console.log(getHumanChoice());

function playRound(){
    let human = getHumanChoice().toLowerCase();
    let computer = getComputerChoice().toLowerCase();

    console.log(human);
    console.log(computer);

    if (human === "rock"){
        if (computer === "scissors"){
            console.log("You win! Rock beats Scissors");
            humanScore += 1;
        } else if (computer === "rock"){
            console.log("It's a tie! Rock does not beat a rock")
        } else if (computer === "paper"){
            console.log("You lose! Paper beats Rock");
            computerScore += 1;
        }
    } else 
    if (human === "paper"){
        if (computer === "scissors"){
            console.log("You lose! Scissors beats Rock");
            computerScore += 1;
        } else if (computer === "rock"){
            console.log("You win! Paper beats Rock")
            humanScore +=1;
        } else if (computer === "paper"){
            console.log("It's a tie! Paper does not beat a paper");
        }
    } else
    if (human === "scissors"){
        if (computer === "scissors"){
            console.log("It's a tie! Scissors does not beat a scissors");
        } else if (computer === "rock"){
            console.log("You lose! Rock beats scissors")
            computerScore +=1;
        } else if (computer === "paper"){
            console.log("You win! Scissors beats Paper");
            humanScore += 1;
        }
    }
}


function playGame(){


    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

    if(humanScore > computerScore)
        console.log("You win!");
    else
        console.log("You lose!");
}

playGame();



