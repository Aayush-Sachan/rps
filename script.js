button = document.querySelectorAll("button")
res= document.querySelector("#result")
score= document.querySelector("#score")
function play(user,comp){
    if(user=="Rock"){
        if(comp=="Rock")return "Tie"
        if(comp=="Paper") return "You Lost"
        if(comp=="Scissor") return "You won"
    }
    if(user=="Paper"){
        if(comp=="Paper")return "Tie"
        if(comp=="Scissor") return "You Lost"
        if(comp=="Rock") return "You won"
    }
    if(user=="Scissor"){
        if(comp=="Scissor")return "Tie"
        if(comp=="Rock") return "You Lost"
        if(comp=="Paper") return "You won"
    }
}
let playerpoint=0
let comppoint=0
score.textContent=`you : ${playerpoint} comp : ${comppoint}`;
button.forEach(but=>{
    but.addEventListener("click",()=>{
        let userchoice= but.id;
        let compchoice= function(){
            let ch= ["Rock","Paper","Scissor"];
            return ch[Math.floor(Math.random()*3)];
        }();
        let result=play(userchoice,compchoice);
        if(result=="You won")playerpoint++;
        if(result=="You Lost")comppoint++;
        res.textContent=result;
        score.textContent=`you : ${playerpoint} comp : ${comppoint}`;
        setTimeout(()=>{
            if(playerpoint==5 || comppoint==5){
                if(playerpoint>comppoint)alert("you won");
                else alert("you lost");
                playerpoint=0;
                comppoint=0;
                score.textContent=`you : ${playerpoint} comp : ${comppoint}`;
            }
        },1000);

    })
})
