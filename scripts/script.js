const appTitle = document.getElementById("app-title")
const movieCount = document.getElementById("movie-count")

// select #movie-form        → store in movieForm
const movieForm = document.getElementById("movie-form")
// select #title-input       → store in titleInput
const titleInput = document.getElementById("title-input")
// select #genre-input       → store in genreInput
const genreInput = document.getElementById("genre-input")
// select #movie-list        → store in movieList
const movieList = document.getElementById("movie-list")
// select #clear-watched-btn → store in clearWatchedBtn
const clearWatchedBtn = document.getElementById("clear-watched-btn")

// select ALL elements with class "filter-btn" using querySelectorAll
filterBtns = document.querySelectorAll(".filter-btn")
// store them in filterBtns — you'll loop over them in Phase 6

