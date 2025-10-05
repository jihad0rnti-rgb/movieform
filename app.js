const form = document.getElementById("mainForm");
const titleInput = document.getElementById("titleInput");
const yearInput = document.getElementById("yearInput");

const actorInput = document.getElementById("actorInput");
const addActorBtn = document.getElementById("addActorBtn");
const actorsList = document.getElementById("actorsList");
let actors = [];

const movieInput = document.getElementById("movieInput");
const addMovieBtn = document.getElementById("addMovieBtn");
const moviesList = document.getElementById("moviesList");
let movies = [];

// Array to store all submissions
let submissions = [];

// Add Actor
addActorBtn.addEventListener("click", () => {
  const actor = actorInput.value.trim();
  if (actor !== "") {
    actors.push(actor);
    renderChips(actors, actorsList);
    actorInput.value = "";
  }
});

// Add Movie
addMovieBtn.addEventListener("click", () => {
  const movie = movieInput.value.trim();
  if (movie !== "") {
    movies.push(movie);
    renderChips(movies, moviesList);
    movieInput.value = "";
  }
});

// Render chips
function renderChips(items, container) {
  container.innerHTML = "";
  items.forEach((item, index) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.textContent = item;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => {
      items.splice(index, 1);
      renderChips(items, container);
    });

    chip.appendChild(removeBtn);
    container.appendChild(chip);
  });
}

// Submit Form
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const year = parseInt(yearInput.value);

  // validate year
  if (year < 1879) {
    alert("Year cannot be less than 1879 ❌");
    return;
  }

  // Create new object
  const data = {
    title: titleInput.value.trim(),
    year,
    actors: [...actors],
    movies: [...movies],
  };

  // Push into submissions array
  submissions.push(data);

  console.log("All Submissions:", submissions);

  // Reset inputs
  titleInput.value = "";
  yearInput.value = "";
  actors = [];
  movies = [];
  renderChips(actors, actorsList);
  renderChips(movies, moviesList);
});
