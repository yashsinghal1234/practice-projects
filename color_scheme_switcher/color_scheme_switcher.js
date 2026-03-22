const buttons = document.querySelectorAll('.button')


buttons.forEach(function (button) {
    console.log(button)
    button.addEventListener('click', function (e) {
        console.log(e)
        console.log(e.target.id)
        switch (e.target.id) {
            case "grey":
                document.body.style.backgroundColor = e.target.id
                break
            case "yellow":
                document.body.style.backgroundColor = e.target.id
                break
            case "white":
                document.body.style.backgroundColor = e.target.id
                break
            case "blue":
                document.body.style.backgroundColor = e.target.id
                break
            case "purple":
                document.body.style.backgroundColor = e.target.id
                break
        }
    })
})