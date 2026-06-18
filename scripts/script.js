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
let currentFilter = "all"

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
  updateCount()
  applyFilter(currentFilter)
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
  span1.textContent = `Title: ${title}`
  const span2 = document.createElement("span")
  span2.classList.add("movie-genre")
  if (genre) {
    span2.textContent = `Genre: ${genre}`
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
  btn1.textContent = "Mark Watched"
  const btn2 = document.createElement("button")
  btn2.classList.add("remove-btn")
  btn2.textContent = "Remove"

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

movieList.addEventListener("click", (event) => {
  // 1. If the click was not on a BUTTON, return early
  //    hint: event.target.tagName === "BUTTON"
  event.target.tagName === "BUTTON";

  // 2. Get the card the button lives in
  //    hint: event.target.closest("li")
  const card = event.target.closest("li")

  // 3. Was it the remove button?
  //    - Check: event.target.classList.contains("remove-btn")
  //    - If yes: remove the card from the DOM entirely
  //      hint: card.remove()
  if(event.target.classList.contains("remove-btn")){
    card.remove();
    updateCount();
    applyFilter(currentFilter);
  }
  //    - // TODO: call updateCount() here — Phase 6
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6


  // 4. Was it the watch button?
  //    - Check: event.target.classList.contains("watch-btn")
  //    - If yes: toggle the "watched" class on the card
  //      hint: card.classList.toggle("watched")
  if(event.target.classList.contains("watch-btn")){
    card.classList.toggle("watched");
    if(card.classList.contains("watched")){
      event.target.textContent = "Unmark Watched"
    }else if(!card.classList.contains("watched")){
      event.target.textContent = "Mark Watched"
    }

  }
  //    - Update the button's textContent based on the new state:
  //      if the card now has .watched → set button text to "Unmark Watched"

  //      if it no longer has .watched → set button text to "Mark Watched"
  //      hint: card.classList.contains("watched") returns true or false
  //    - // TODO: call applyFilter(currentFilter) here — Phase 6
})

function updateCount() {
  // 1. Query all cards in the list
  //    hint: movieList.querySelectorAll(".movie-card").length
  let count = movieList.querySelectorAll(".movie-card").length

  // 2. Update movieCount.textContent
  //    e.g. "3 movies" or "1 movie" — handle the singular if you want a bonus
  movieCount.textContent = `Movie Count: ${count}`
}

function updateFilterButtons(activeFilter) {
  // 1. Loop over filterBtns
  filterBtns.forEach((btn)=>{
    btn.classList.remove("active-filter")
    if(btn.id === "filter-"+activeFilter){
      btn.classList.add("active-filter")
    }
  })
  // 2. On each button:
  //    - first remove "active-filter" from every button
  //    - then add it back only to the one whose id matches the active filter
  //      hint: btn.id === "filter-" + activeFilter
}

function applyFilter(filter) {
    // 1. Update the currentFilter variable so the rest of the app knows what's active

  // 2. Update which button looks active
  //    hint: call updateFilterButtons(filter)

  // 3. Get all cards in the list
  //    hint: movieList.querySelectorAll(".movie-card")
  currentFilter = filter;
  updateFilterButtons(filter);

  const cardList = movieList.querySelectorAll(".movie-card");

  // 4. Loop over every card and decide: show it or hide it?
  //    if filter === "all"       → show every card
  //    if filter === "watched"   → show cards with .watched, hide the rest
  //    if filter === "unwatched" → show cards without .watched, hide the rest
  //    hint: card.classList.contains("watched") tells you the card's current state
  //    hint: card.classList.add("filtered-out") hides it, .remove("filtered-out") shows it

  cardList.forEach((card) => {
    card.classList.remove("filtered-out");
    console.log(`current: ${currentFilter}`)

    if (filter === "watched" && !card.classList.contains("watched")) {
      card.classList.add("filtered-out");
    } else if (filter === "unwatched" && card.classList.contains("watched")) {
      card.classList.add("filtered-out");
    }
    // "all" — nothing to hide, removal above is enough
  });
}


// The filter-all button calls applyFilter("all")
// The filter-watched button calls applyFilter("watched")
// The filter-unwatched button calls applyFilter("unwatched")
// attach to the parent that wraps all filter buttons
document.getElementById("filter-bar").addEventListener("click", (event) => {
  if (event.target.id === "filter-all") {
    console.log("all")
    applyFilter("all")
  } else if (event.target.id === "filter-watched") {
    console.log("watched")
    applyFilter("watched")
  } else if (event.target.id === "filter-unwatched") {
    console.log("unwatched")
    applyFilter("unwatched")
  }
})
// You can do this with three separate addEventListener calls — one per button
// Or loop over filterBtns and extract the filter name from each button's id
//   hint: btn.id.replace("filter-", "") turns "filter-watched" into "watched"