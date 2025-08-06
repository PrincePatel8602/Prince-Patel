let userScore=0;
let compScore=0;




const choices= document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");
let user_score = document.querySelector("#user-score");
let comp_score = document.querySelector("#comp-score");

const genCompChoice=()=>{

    const options=["rock"]
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};



   
const drawGame=()=>{
    msg.innerText="Game was Draw. Play again.";
    msg.style.backgroundColor="#081b31"; 
};

   const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        
        
        userScore++;
        
        user_score.innerText = userScore;
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";

    }else{
        
        
        compScore++;
        comp_score.innerText = compScore;
        msg.innerText=`You lost! Your ${compChoice} beats ${userChoice}`;
          msg.style.backgroundColor="red";
        
        
    }
    };
    const playGame=(userChoice)=>{
    
    
    const compChoice=genCompChoice();
    
    
    if(userChoice===compChoice){
        drawGame();
    }else{
      let userWin=true;
      if(userChoice==="rock"){
       if (compChoice==="paper"){
        userWin=false;
       }
      } else if(userChoice==="paper"){
       if (compChoice==="scissors"){
        userWin=false;
       }
      }else if (userChoice==="scissors"){
       if (compChoice==="rock"){
        userWin=false;
       }
      }
    
      showWinner(userWin,userChoice,compChoice);
    }
};



choices.forEach((choice)=>{
    
    
    
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        
        playGame(userChoice);
    });


    });

     