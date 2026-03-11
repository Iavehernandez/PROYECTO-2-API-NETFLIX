

const createMovieCard = (movie) => {

    const link = document.createElement("a");
    link.href = movie.url;
    link.target = "_blank";

    const imageContainer = document.createElement("div");
    imageContainer.classList.add("image-container");

    const img = document.createElement("img");
    img.classList.add("img-peliculas");
    img.src = movie.image.medium;

    imageContainer.appendChild(img);
    link.appendChild(imageContainer);

   
    return link;
}

 const loadMovies = async () => {
    const peliculasGrid = document.getElementById("peliculas-grid");

    try {

        const response = await axios.get("https://api.tvmaze.com/shows?page=1", {params: {limit: 100}});
        const movies = response.data;
        console.log(movies);

        for (const movie of movies){
           
            const imgMovie = createMovieCard(movie);
            peliculasGrid.appendChild(imgMovie)
        }
        
    } catch (error) {
        console.error(error)
    }
}

const movieSearch = async () => {
    const movieName = document.getElementById("movie-search").value.toLowerCase();
    const peliculasGrid = document.getElementById("peliculas-grid");

    if (movieName){
        try {
            const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${movieName}`);
            const movies = response.data
      
            peliculasGrid.innerHTML = "";

            for (const result of movies) {
                const movie = result.show;
                const movies = createMovieCard(movie);

                peliculasGrid.appendChild(movies)
            }
        } catch (error) {
            console.error(error)
        }
    }
}

document.getElementById("movie-search").addEventListener("keypress", function (e){
    if(e.key === "Enter")
    movieSearch();
})

document.addEventListener("DOMContentLoaded", loadMovies);

