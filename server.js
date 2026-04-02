const express = require('express')
const app = express()
const port = 8080
app.use(express.json())
app.listen(port, () => { 
    console.log(`Server is running on port ${port}`) 
})
let movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
  { id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", year: 1999 },
  { id: 3, title: "Interstellar", director: "Christopher Nolan", year: 2014 }
];
app.get('/movies', (req, res) => { 
const year = req.query.year;
    if (year) {
        const filteredMovies = movies.filter((movie) => movie.year == parseInt(year));
     res.json(filteredMovies);
    }
    res.json(movies);
});

       




app.get('/movies/:id', (req, res) => { 
    const movie = movies.find(m => m.id === parseInt(req.params.id)) 
    if (!movie){
         return res.status(404).send('Movie not found')
    }else{
        res.json(movie).status(200)
    }
}) 
app.post('/movies', (req, res) => { 
    const { title, director, year } = req.body 
    if (!title || !director || !year) {
        return res.status(400).send('გთხოვთ, შეავსოთ ყველა ველი: title, director, year')
    } if (typeof year !== 'number') { 
        return res.status(400).send('year უნდა იყოს რიცხვი')
    }
    const newMovie = { 
        id: movies.length + 1, 
        title, 
        director, 
        year 
    } 
    movies.push(newMovie) 
    res.status(201).json(newMovie)
}) 
app.patch("/movies/:id", (req, res) => { 
 const movie = movies.find(m => m.id === parseInt(req.params.id))
 if (!movie) {
  return res.status(404).send('Movie not found')
 }else{ 
    const { title, director, year } = req.body
    if (title) movie.title = title
    if (director) movie.director = director
    if (year) movie.year = year
    res.json(movie)
 }

}) 
app.delete("/movies/:id", (req, res) => { 
const movie = movies.find(m => m.id === parseInt(req.params.id))
    if (!movie) { 
    return res.status(404).send('Movie not found')
}else{
    res.status(200).json("Movie deleted")
    const index = movies.indexOf(movie);
    movies.splice(index, 1);
}
    
})