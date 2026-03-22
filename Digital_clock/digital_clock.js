let clock = document.querySelector('#clock')

// we want to get the time continuous 
//we will use setInterval it take a method and run again again in the given interval 
// syntax is important of this 
setInterval(function(){
    let date = new Date()
    // console.log(date.toLocaleTimeString())
    clock.innerHTML = date.toLocaleTimeString()
}, 1000)