const form = document.getElementById("movieForm");
const movieList = document.getElementById("movieList");
const loadingText = document.getElementById("loading");

const API_URL = "https://crudcrud.com/api/69510db36e654e97953443e623e239b6";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const movie = {
    title: document.getElementById("title").value,
    duration: document.getElementById("duration").value,
    year: document.getElementById("year").value,
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });

    form.reset();
    fetchAllMovies();
  } catch (error) {
    console.error("Error:", error);
  }
});

async function fetchAllMovies() {
  movieList.innerHTML = "";
  loadingText.textContent = "იტვირთება...";

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    loadingText.textContent = "";

    data.forEach((movie) => {
      const li = document.createElement("li");
      li.textContent = `${movie.title} - ${movie.duration} min (${movie.year})`;
      movieList.appendChild(li);
    });
  } catch (error) {
    loadingText.textContent = "შეცდომა!";
    console.error(error);
  }
}

fetchAllMovies();
