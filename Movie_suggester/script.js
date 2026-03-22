const movieBox = document.querySelector("#movieBox")
const apikey = "ee9f7eca"

const keywords = ["space","love","war","music","science","magic","adventure","crime","animation","history"]
const today = new Date()
const keyword = keywords[today.getDate()%keywords.length]
const index = today.getDate()%10;

fetch(`https://www.omdbapi.com/?apikey=${apikey}&s=${keyword}`)
.then(function(response){
    return response.json()
})
.then(function(data){
    if(data.Response === "True" && data.Search.length>0){
        const movie = data.Search[index%data.Search.length]
        return fetch(`https://www.omdbapi.com/?apikey=${apikey}&i=${movie.imdbID}`)
    }
    else{
        throw new Error("No movie found.")
    }
})
.then(function(response){
    return response.json()
})
.then(function(movie){
    movieBox.innerHTML = `
        <div class="card">
            <img src="${movie.Poster}" alt="${movie.Title}" />
            <div>
                <h3>${movie.Title} (${movie.Year})</h3>
                <p><strong>Genre: </strong>${movie.Genre}</p>
                <p><strong>Plot: </strong>${movie.Plot}</p>
                <p><strong>IMDB Rating: </strong>${movie.imdbRating}</p>
            </div>
        </div>
    `
})
.catch(function(error){
    movieBox.innerHTML = `<p style=color:red;>Error: ${error.message}`
    console.log(error)
})