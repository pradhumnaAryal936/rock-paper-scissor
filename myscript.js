function getRandomInt(max){
            return Math.floor(Math.random() * max);
        }
        function getComputerChoice(){
            let choice = getRandomInt(3);
            if(choice === 0){
                return "rock";
            }
            else if (choice === 1){
                return "paper"; 
            }
            else{
                return "scissor";
            }

        }
        

        function getHumanChoice(){
            let choice = prompt("Enter your choice (Rock or paper or scissor) : " , "rock");
            return choice ;
        }
        

        let humanScore = 0 ;
        let computerScore = 0 ;

        function playRound(humanChoice , computerChoice){
            humanChoice = humanChoice.toLowerCase();
            if(humanChoice.trim() === "rock" && computerChoice.trim() === "paper"){
                ++computerScore;
                console.log("You lose! " + computerChoice + " beats " + humanChoice);
            }
            else if(humanChoice.trim() === "rock" && computerChoice.trim() === "rock"){
                console.log("You tie! " + computerChoice + " equals " + humanChoice);
            }
            else if(humanChoice.trim() === "rock" && computerChoice.trim() === "scissor"){
                ++humanScore;
                console.log("You Win! " + humanChoice + " beats " + computerChoice);
            }
            else if(humanChoice.trim() === "paper" && computerChoice.trim() === "paper"){

                console.log("You tie! " + computerChoice + " equals " + humanChoice);
            }
            else if(humanChoice.trim() === "paper" && computerChoice.trim() === "rock"){
                ++humanScore;
                console.log("You Win! " + humanChoice + " beats " + computerChoice);
            }
            else if(humanChoice.trim() === "paper" && computerChoice.trim() === "scissor"){
                ++computerScore;
                console.log("You lose! " + computerChoice + " beats " + humanChoice);
            }
            else if(humanChoice.trim() === "scissor" && computerChoice.trim() === "paper"){
                ++humanScore;
                console.log("You win! " + humanChoice + " beats " + computerChoice);
            }
            else if(humanChoice.trim() === "scissor" && computerChoice.trim() === "rock"){
                ++computerScore;
                console.log("You lose! " + computerChoice + " beats " + humanChoice);
            }
            else if(humanChoice.trim() === "scissor" && computerChoice.trim() === "scissor"){

                console.log("You tie! " + computerChoice + " equals " + humanChoice);
            }
        }
        

        function playGame(){
            let round = 1;
            
            for(let i = 0 ; i < 5 ; i++)
        {
            console.log("Round " + round++ + ": ");
            let computerSelection = getComputerChoice();
            let humanSelection = getHumanChoice();
            playRound(humanSelection , computerSelection );
        }
            if(humanScore > computerScore){
                return 1;
            }
            else{
                return 0;
            }
        }

        let winner = playGame();
        console.log("WINNER : ");
        if(winner === 1){
            console.log("You win with score " + humanScore);
        }
        else if(winner === 0){
            console.log("Computer win with score " + computerScore);
            console.log("Better Luck Next Time !");
        }
