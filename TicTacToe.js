let currentPlayer = "X"
let arr = Array(9).fill(null)
gameover = false

function checkWinner(){
    const winnerbox = document.getElementById("win");
    console.log(winnerbox)
    if(
        (arr[0] !==null && arr[0] == arr[1] && arr[1] == arr[2]) ||
        (arr[3] !==null && arr[3] == arr[4] && arr[4] == arr[5]) ||
        (arr[6] !==null && arr[6] == arr[7] && arr[7] == arr[8]) ||
        (arr[0] !==null && arr[0] == arr[3] && arr[3] == arr[6]) ||
        (arr[1] !==null && arr[1] == arr[4] && arr[4] == arr[7]) ||
        (arr[2] !==null && arr[2] == arr[5] && arr[5] == arr[8]) ||
        (arr[0] !==null && arr[0] == arr[4] && arr[4] == arr[8]) ||
        (arr[2] !==null && arr[2] == arr[4] && arr[4] == arr[6])
    ) {
        winnerbox.innerText = `Winner is: ${currentPlayer}`;
        winnerbox.style.display = "block";
        gameover = true
        return;
    } 
    if(!arr.some(e=> e===null)){
        winnerbox.innerText = `Game Draw`;
        winnerbox.style.display = "block";
        gameover = true
        return
    }
    
}


function handleClick(el){
    if(gameover) return;
    const id = Number(el.id)
    if(arr[id]!==null)
        return
    arr[id] = currentPlayer
    el.innerText = currentPlayer
    checkWinner()
    if(!gameover){
    currentPlayer = currentPlayer==="X" ? "O" : "X" 
    }

}

function restart(){
    location.reload()
}