let userScore=0;
let compScore=0;
const images = document.querySelectorAll(".image");
const msg = document.querySelector("#msg");
const user=document.querySelector("#user");
const comp=document.querySelector("#comp");
const compinput = ()=>{
    const option = ["rock","paper","scissor"];
    const idx = Math.floor(Math.random()*3);
    return option[idx];
};
const drawfun = () =>{
    console.log("THE GAME WAS DRAW");
    msg.innerText="THE GAME WAS DRAW.PLAY AGAIN!!";
    msg.style.backgroundColor="black";
};
const showWin = (userwin,userchoice,compchoice)=>{
    if(userwin===true){
        console.log("YOU WON");
        userScore++;
        user.innerText=userScore;
        msg.innerText=`YOU WON!!!! .Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        console.log("YOU LOST");
        compScore++;
        comp.innerText=compScore;
        msg.innerText= `YOU LOSE. Computers ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};
images.forEach((image)=>{
    image.addEventListener("click",()=>{
        const userchoice = image.getAttribute("id");
        playgame(userchoice);

    });
});
const playgame = (userchoice)=>{
    console.log("user choice",userchoice);

    const compchoice = compinput();
    console.log("Computer choice",compchoice);

    if(userchoice===compchoice){
        drawfun();
    }else{
        let userwin = true;
        if(userchoice==="rock"){
            userwin = compchoice==="paper"? false:true;
        }else if(userwin==="paper"){
            userwin = compchoice==="scissor"?false:true;
        } else{
            userwin = compchoice==="rock"?false:true;
        }
        showWin(userwin,userchoice,compchoice);
    }
}

