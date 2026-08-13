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

console.log(getComputerChoice());

function getHumanChoice(){
    let humanChoice = prompt("rock, paper, scissors?");
    return humanChoice;
}

console.log(getHumanChoice());