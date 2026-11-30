# FloraDesk
const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", async (e) => {
    const searchValue = e.target.value.toLowerCase();

    const response = await fetch("https://example.com/api/movies");
    const data = await response.json();

    const results = data.filter(movie =>
        movie.title.toLowerCase().includes(searchValue)
    );

    console.log(results);
});