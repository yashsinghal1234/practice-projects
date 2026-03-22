let userScore = 0
let compScore = 0

let choices = document.querySelectorAll('.choice')
let msg = document.querySelector('#msg')
let userScorep = document.querySelector('#user-score')
let compScorep = document.querySelector('#comp-score')

function playGame(userChoice){
    let compChoice = genCompChoice()
    if(compChoice === userChoice){
        msg.innerText = "It's a Draw"
        msg.style.backgroundColor = '#081b31'
    }
    else{
        let userWin = true
        if(userChoice === 'rock'){
            if(compChoice === 'paper'){
                userWin = false
            }
        }
        else if(userChoice === 'paper'){
            if(compChoice === 'scissors'){
                userWin = false
            }
        }
        else{
            if(compChoice === 'rock'){
                userWin = false
            }
        }
        showWinner(userWin,userChoice,compChoice)
    }
}

function showWinner(userWin,userChoice,compChoice){
    if(userWin){
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = 'green'
        userScore++
        userScorep.innerText = `${userScore}`
    }
    else{
        msg.innerText = `You lose! Computer ${compChoice} beats ${userChoice}`
        msg.style.backgroundColor = 'red'
        compScore++
        compScorep.innerText = `${compScore}`
    }
}
function genCompChoice(){
    const options = ['rock','paper','scissors']
    let compChoice = options[Math.floor(Math.random()*3)]
    return compChoice
}
choices.forEach(function(choice){
    choice.addEventListener('click',function(e){
        const userChoice = choice.getAttribute('id')
        playGame(userChoice)
    })
})

document.querySelector('#reset-btn').addEventListener('click', function(){
    userScore = 0
    compScore = 0
    userScorep.innerText = 0
    compScorep.innerText = 0
    msg.innerText = 'Play your move'
    msg.style.backgroundColor = '#081b31'
})