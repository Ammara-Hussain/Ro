let choices = document.querySelectorAll('.choice');
let you=document.querySelector(".you-div");
let computer=document.querySelector(".computer-div");
let result = document.querySelector(".result");
let winSound =new Audio("win.mp3");
let lostSound=new Audio("lost.mp3");
let drawSound=new Audio("draw.mp3");
function startShake(){
    you.style ="animation: shake 1s linear 3;"
    computer.style="animation: shake 1s linear 3;"
    // Reset to default fists before real choice appears
    you.innerText = "👊";
    computer.innerText = "👊";
}
function stopShake(){

  you.style.animation="none";
  computer.style.animation="none";
}



choices.forEach((choice)=>{
    choice.addEventListener('click', ()=>{
        result.innerText="";
      result.classList.remove("win","lost","draw");
      you.innerText="👊";
      computer.innerText="👊";
      winSound.pause();
    lostSound.pause();
    drawSound.pause();
        startShake();
        let userChoice=choice.getAttribute("id");
        let options=["rock","paper","scissor"];
        let computerIndex=Math.floor(Math.random()*3);
        let computerChoice=options[computerIndex];
      setTimeout(()=>{
        stopShake();
         // for randomly generate computer choice
      
       playGame(userChoice,computerChoice); /*emojis + result shown after  shake*/
      },3000);
      
      
       
    })
})
function playGame(userChoice,computerChoice){
// Your Hand
    if(userChoice === "rock"){
        you.innerText="👊";
    }else if(userChoice === "paper"){
        you.innerText="🖐";
    }else{
        you.innerText="✌";
    }

// Computer's hand
     if(computerChoice === "rock"){
       computer.innerText="👊";
    }else if(computerChoice === "paper"){
        computer.innerText="🖐";
    }else{
       computer.innerText="✌";
    }


 
 
    // Game - Draw
    if(userChoice === computerChoice){
drawSound.play();
    result.innerText="Draw";
    result.classList.add("draw");
    
    }
    else if(userChoice === "rock" && computerChoice === "scissor" || userChoice==="paper" && computerChoice==="rock" || userChoice==="scissor" && computerChoice==="paper"){
winSound.play();
    result.innerText="You Won!";
   result.classList.add("win");

    }else{

lostSound.play();
    result.innerText="You Lost!";
   
    result.classList.add("lost");

    }

}