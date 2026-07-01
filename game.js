let humanScore = 0;
let computerScore = 0;

//step one
function getComputerChoice(){
   const choice = Math.floor(Math.random() * 3) + 1; 

    if (choice === 1){
        return "rock";
    } else if (choice===2 ){
        return "paper";
    }else{
        return "scissors";
    }
 
}

//step two
function getHumanChoice(){
    const choice = prompt("What is your choice: ");
    return choice;
}

//step four 
function playRound(){
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();
    
        const cleanHumanChoice = humanChoice.toLowerCase().trim();
        
        if (computerChoice === "paper" && cleanHumanChoice === "rock"){
            computerScore +=1; 
            console.log("You lose! Paper beats Rock");
        } else if(computerChoice === "rock" && cleanHumanChoice === "scissors"){
            computerScore +=1; 
            console.log("You lose! Rock beats Scissors");
            // console.log("Computer Score: ")
        } else if(computerChoice === "scissors" && cleanHumanChoice === "paper"){
            computerScore +=1;
            console.log("You lose! Scissors beats Paper");
        } else if(computerChoice === "rock" && cleanHumanChoice ==="paper"){
            humanScore +=1;
            console.log("You win! Paper beats Rock");
        }else if(computerChoice === "paper" && cleanHumanChoice ==="scissors"){
            humanScore +=1;
            console.log("You win! Scissors beats Paper");
        } else if(computerChoice === "scissors" && cleanHumanChoice === "rock"){
            humanScore +=1;
            console.log("You win! Scissors beats Rock");
        } else if(computerChoice === humanChoice){
            console.log("Try Again!! Same choice as computer, not counted in score :0");
        }
}

//step five 
function playGame(){
 console.log("Rock! Paper! Scissors! Five Rounds ! Let's Go!");
 
for(i=0;i<=4;i++){
    playRound();
}

console.log("-----------------FINAL SCORE------------------------");
if(humanScore > computerScore){
    console.log(`You win , your score: ${humanScore}`);
}else{
    console.log(`HAHA! You lose , your score:${humanScore} ,computer's score: ${computerScore}`);
}
}

playGame();


    
