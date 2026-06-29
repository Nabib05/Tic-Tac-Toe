const main=document.querySelector("#main");
let chance="X"; //X, O
let game=["","","","","","","","",""];
main.addEventListener("click",(e)=>{
    let currIndex=parseInt(e.target.dataset.index);
    if(e.target.innerText==""){
    e.target.innerText=chance;
    game[currIndex]=chance;
    let isUserWin=checkWin();
    if(isUserWin){
        setTimeout(()=>{
        alert(`${chance} win`)
        resetGame();

        },150) //Showing the alert after UI is updated.
    }
    else if(isTie()){
        setTimeout(()=>{
            alert("Its a Tie");
            resetGame();
        },150)
    }
    else{
    chance=chance=="X"?"O":"X";}
}
})

//Function to check tie.(If all boxes are filled without making anuone win)
function isTie(){
    for(let i=0;i<game.length;i++){
        if(game[i]==""){
            return false;
        }
    }
    return true;
}

//Function to Reset the game.
function resetGame(){
    let allDiv=main.children; //Getting all childrens of main(All 9 Boxes)
    for(let i=0;i<allDiv.length;i++){
        allDiv[i].innerText=""; //Changing the text of each box to ""(Empty String)
    }
    game=["","","","","","","","",""]; //Reset Game array
    chance="X"; //Making the chance to X
}

function checkWin(){
    if(checkEqual(chance,0,1,2) || checkEqual(chance,3,4,5) || checkEqual(chance,6,7,8)){
        return true;
    }
    else if(checkEqual(chance,0,3,6) || checkEqual(chance,1,4,7) || checkEqual(chance,2,5,8)){
        return true;
    }
    else if(checkEqual(chance,2,4,6) || checkEqual(chance,0,4,8)){
        return true;
    }
    return false;
}

function checkEqual(target,...element){
    for(let i=0;i<element.length;i++){
        if(game[element[i]]!=target){
            return false;
        }
    }
    return true;
}