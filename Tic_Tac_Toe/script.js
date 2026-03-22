let boxes = document.querySelectorAll('.box')
let resetbtn = document.querySelector('#reset')
let newGame = document.querySelector('#new-Game')
let msgCont = document.querySelector('.msg-container')
let msg = document.querySelector('#msg')
let turnO = true; // traking the tern of which player

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [6,7,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5]
]


boxes.forEach(function(box){
    box.addEventListener('click',function(){
        if(turnO){
            box.innerText = 'O'
        }
        else{
            box.innerText = 'X'
        }
        turnO = !turnO
        // value changes on clicking again on the already clicked box which is wrong
        box.disabled = true;
        checkWinner()
    })
})

function checkWinner() {
    let isWinner = false;

    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== '' && pos2Val !== '' && pos3Val !== '') {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                isWinner = true;
                return;
            }
        }
    }

    let isDraw = true;
    for (let box of boxes) {
        if (box.innerText === '') {
            isDraw = false;
            break;
        }
    }

    if (!isWinner && isDraw) {
        msg.innerText = "It's a Draw!";
        msgCont.classList.remove("hide");

        for (let box of boxes) {
            box.disabled = true;
        }
    }
}


function showWinner(winner){
    msg.innerText = `Congratulations, Winner is ${winner}`
    msgCont.classList.remove("hide")
    for(let box of boxes){
        box.disabled = true;
    }
}
function enableGame(){
    turnO = true
    for(let box of boxes){
        box.disabled = false
        box.innerText = ''
    }
}
function resetGame(){
    turnO = true;
    enableGame()
    msgCont.classList.add("hide")
}

newGame.addEventListener('click', resetGame)
resetbtn.addEventListener('click', resetGame)