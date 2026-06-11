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
const filterBtns = document.querySelectorAll(".filter-btn")
// store them in filterBtns — you'll loop over them in Phase 6
let title;
let genre;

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
    title = titleInput.value;
  // 3. Read the genre the same way
    genre = genreInput.value;

  // 4. Log both values to the console
    console.log(title, genre)
  //    Type a title and genre, submit — confirm you see them in DevTools

  movieList.append(createMovieCard(title, genre));
  // 5. At the end, reset the form so the inputs are blank for the next entry
  //    hint: movieForm.reset() clears all inputs in the form at once
    movieForm.reset();
  // 6. Don't build cards yet — that's Phase 4
})

function createMovieCard(title, genre) {
  // 1. Create the outer <li>
  //    - give it the class "movie-card"
  //    - use setAttribute to set data-genre to the genre value
  const li = document.createElement("li")
  li.classList.add("movie-card");
  li.setAttribute("data-genre", genre)

  // 2. Create a <div> for the info section — class "movie-info"
  //    Inside it, create two <span> elements:
  //    - one with class "movie-title" — set its textContent to title
  //    - one with class "movie-genre" — set its textContent to genre (show "No genre" if empty)
  //    Append both spans into the info div
  const info_div = document.createElement("div");
  const span1 = document.createElement("span");
  span1.classList.add("movie-title")
  span1.textContent = title
  const span2 = document.createElement("span")
  span2.classList.add("movie-genre")
  if (genre) {
    span2.textContent = genre
  } else {
    span2.textContent = "No genre"
  }
  info_div.appendChild(span1)
  info_div.appendChild(span2)


  // 3. Create a <div> for the buttons — class "movie-actions"
  //    Inside it, create two <button> elements:
  //    - one with class "watch-btn" — textContent "Mark Watched"
  //    - one with class "remove-btn" — textContent "Remove"
  //    Append both buttons into the actions div
  const btn_div = document.createElement("div");
  btn_div.classList.add("movie-actions")
  const btn1 = document.createElement("button")
  btn1.classList.add("watch-btn")
  const btn2 = document.createElement("button")
  btn2.classList.add("remove-btn")

  btn_div.appendChild(btn1)
  btn_div.appendChild(btn2)
  // 4. Append the info div and actions div into the <li>
  li.appendChild(info_div);
  li.appendChild(btn_div);

  // 5. return the card — do NOT append it here
  //    The function's job is to build and return. Appending is the caller's job.
  console.log(li)
  return li;
}

