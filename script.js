// 🎬 Clean OTT Redirect (No weird text)
document.querySelectorAll(".watch-btn").forEach(button => {
    button.addEventListener("click", () => {
        let title = button.getAttribute("data-title");

        // Clean search (no long sentence)
        let query = encodeURIComponent(title + " OTT");

        window.open(`https://www.google.com/search?q=${query}`, "_blank");
    });
});

// 🔍 Search
function searchMovies() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(movie => {
        let title = movie.getAttribute("data-title");
        movie.style.display = title.includes(input) ? "block" : "none";
    });
}

// 🎯 Filter
function filterCategory(category) {
    let movies = document.querySelectorAll(".movie-card");

    movies.forEach(movie => {
        let cat = movie.getAttribute("data-category");
        movie.style.display = (category === "all" || cat === category) ? "block" : "none";
    });
}