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

const showForm = document.getElementById("show-form")
const clearWatchedBtn = document.getElementById("clear-watched-btn")


// select ALL elements with class "filter-btn" using querySelectorAll
filterBtns = document.querySelectorAll(".filter-btn")
// store them in filterBtns — you'll loop over them in Phase 6


showForm.addEventListener("click", () => {

    if (showForm.textContent === "\n      Add Movie\n    ") {
        showForm.textContent = "Close"    
        movieForm.classList.toggle("hidden")
    } else {
        showForm.textContent = "\n      Add Movie\n    "
        movieForm.classList.toggle("hidden")
    }

})

movieForm.addEventListener("submit", (event) => {
  // 1. Stop the browser from reloading the page — this must be the very first line
  //    Without this, the page refreshes on every submit and you lose everything
    event.preventDefault()

  // 2. Read the movie title from the input — use .value, not getAttribute
  //    hint: titleInput.value reads the live value the user typed
    let title = titleInput.value;
  // 3. Read the genre the same way
    let genre = genreInput.value;

  // 4. Log both values to the console
    console.log(title, genre)
  //    Type a title and genre, submit — confirm you see them in DevTools

  // 5. At the end, reset the form so the inputs are blank for the next entry
  //    hint: movieForm.reset() clears all inputs in the form at once
    movieForm.reset();
  // 6. Don't build cards yet — that's Phase 4
})
