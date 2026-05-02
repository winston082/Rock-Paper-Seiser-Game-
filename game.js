let userscore=0
let compscore=0

const choises=document.querySelectorAll(".choice")
const masg=document.querySelector("#masg")
const userscoreupdate=document.querySelector("#user-score")
const computerscoreupdate=document.querySelector("#comp-score")


const gencomputerchoice=()=>{
const options=["paper","rock","seiser"]
const ranidx=Math.floor(Math.random()*3)
return options[ranidx]

}


const drawgame=()=>{
    console.log("The game is drawed")
    masg.innerText="Game Drawed ! Play again!"
    masg.style.backgroundColor="black"
}
const showwinner=(userwin,userchoice,comchoise)=>{
    if(userwin){
      userscore++
      userscoreupdate.innerText=userscore
        masg.innerText=`You Win! Your ${userchoice} beat ${comchoise}`
        masg.style.backgroundColor="green"
    }else
        {
            compscore++
      computerscoreupdate.innerText=compscore
            
            masg.innerText=`You lose! Computer${comchoise} beat ${userchoice}`
            masg.style.backgroundColor="red"

    }


}
const playgame=(userchoice)=>{
console.log("userchoice="+userchoice)
// generat compuerchoise
const comchoise=gencomputerchoice()
console.log("computerchoice="+comchoise)



if(userchoice===comchoise){
    drawgame()

}
else{
    let userwin=true
    if(userchoice==="rock"){
        userwin=comchoise==="paper"? false:true
    }
       else if(userchoice==="paper"){
        userwin=comchoise==="seiser"? false:true
    }
         else{
        userwin=comchoise==="rock"? false:true
    }

showwinner(userwin,userchoice,comchoise);



}
}


choises.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
playgame(userchoice)
 
    })
});