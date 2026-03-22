const form = document.querySelector('form') // we select form bcz submit is in form

//on submiting we send some value to the cloud but here we are not doing or wanting that so we need to stop it from happening
// why are we writing height and weight inside bcz if we write it outside we will get the value on page reload that is empty 
// but here we will get the value after clicking
form.addEventListener('submit',function(e){
    e.preventDefault()
    let height = parseInt(document.querySelector('#height').value) // here we are getting the value in string that's why are parsing it int
    let weight = parseInt(document.querySelector('#weight').value)
    let results = document.querySelector('#results')

    if(height<0 || height == "" || isNaN(height)){
        results.innerHTML = "Please give a valid height"
    }
    else if(weight =="" || weight<0 || isNaN(weight)){
        results.innerHTML = "Please give a valid weight"
    }
    else{
        let bmi = (weight/((height*height)/10000)).toFixed(2)
        results.innerHTML = `<span>${bmi}</span>`
    }
})

