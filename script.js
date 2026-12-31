
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

const movies = [
    { title: "Inception", year: 2010, genre: "Sci-Fi", rating: "8.4", poster: "oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
    { title: "The Matrix", year: 1999, genre: "Sci-Fi", rating: "8.2", poster: "f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
    { title: "Pulp Fiction", year: 1994, genre: "Crime", rating: "8.9", poster: "d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
    { title: "Forrest Gump", year: 1994, genre: "Drama", rating: "8.8", poster: "arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
    { title: "The Shawshank Redemption", year: 1994, genre: "Drama", rating: "9.3", poster: "q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
    { title: "Gladiator", year: 2000, genre: "Action", rating: "8.5", poster: "ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
    { title: "Fight Club", year: 1999, genre: "Drama", rating: "8.8", poster: "bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg" },
    { title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, genre: "Fantasy", rating: "8.8", poster: "6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg" },
    { title: "The Lord of the Rings: The Two Towers", year: 2002, genre: "Fantasy", rating: "8.8", poster: "5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg" },
    { title: "The Lord of the Rings: The Return of the King", year: 2003, genre: "Fantasy", rating: "9.0", poster: "rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg" },
    { title: "Titanic", year: 1997, genre: "Romance", rating: "7.9", poster: "9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" },
    { title: "Avatar", year: 2009, genre: "Sci-Fi", rating: "7.9", poster: "6EiRUJpuoeQPghrs3YNktfnqOVh.jpg" },
    { title: "The Batman", year: 2022, genre: "Action", rating: "7.8", poster: "74xTEgt7R36Fpooo50r9T25onhq.jpg" },
    { title: "Top Gun: Maverick", year: 2022, genre: "Action", rating: "8.2", poster: "62HCnUTziyWcpDaBO2i1DX17ljH.jpg" },
    { title: "Guardians of the Galaxy", year: 2014, genre: "Adventure", rating: "8.0", poster: "r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg" },
    { title: "Coco", year: 2017, genre: "Animation", rating: "8.4", poster: "gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg" },
    { title: "Toy Story 4", year: 2019, genre: "Animation", rating: "7.7", poster: "w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg" },
    { title: "The Lion King", year: 2019, genre: "Adventure", rating: "6.8", poster: "2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
    { title: "Parasite", year: 2019, genre: "Thriller", rating: "8.5", poster: "7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
    { title: "Whiplash", year: 2014, genre: "Drama", rating: "8.5", poster: "7fn624j5lj3xTme2SgiLCeuedmO.jpg" },
    { title: "La La Land", year: 2016, genre: "Romance", rating: "8.0", poster: "uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" },
    { title: "Mad Max: Fury Road", year: 2015, genre: "Action", rating: "8.1", poster: "8tZYtuWezp8JbcsvHYO0O46tFbo.jpg" },
    { title: "Spider-Man: Into the Spider-Verse", year: 2018, genre: "Animation", rating: "8.4", poster: "8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg" },
    { title: "John Wick: Chapter 4", year: 2023, genre: "Action", rating: "7.7", poster: "vZloFAK7NmvMGKE7VkF5UHaz0I.jpg" },
    { title: "RRR", year: 2022, genre: "Action", rating: "7.8", country: "India", poster: "tjpiEnZBUAA8pdNPRKa5vP2Zpqw.jpg" },
    { title: "12th Fail", year: 2023, genre: "Drama", rating: "8.1", country: "India", poster: "u7BeOSx3bkXkFNlMg8Ik5h5Jpl8.jpg" },
    { title: "Dangal", year: 2016, genre: "Drama", rating: "7.9", country: "India", poster: "cJRPOLEexI7qp2DKtFfCh7YaaUG.jpg" },
    { title: "Jawan", year: 2023, genre: "Action", rating: "7.2", country: "India", poster: "jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg" },
    { title: "The Wild Robot", year: 2024, genre: "Animation", rating: "8.3", country: "USA", poster: "pZM7mqVI9gnjbZZaKwIBrIc7s70.jpg" }
];

const movieCatalog = document.querySelector("#movie-catalog");
const tvShowCatalog = document.querySelector("#tv-show-catalog");

function renderCatalog(catalog, items) {
    items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const poster = document.createElement("div");
    poster.className = "poster";

    const image = document.createElement("img");
    image.src = `https://image.tmdb.org/t/p/w500/${item.poster}`;
    image.alt = item.title;
    image.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "poster-overlay";

    const watchButton = document.createElement("button");
    watchButton.type = "button";
    watchButton.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i> Watch Now';
    overlay.append(watchButton);

    poster.append(image, overlay);

    const details = document.createElement("div");
    details.className = "movie-details";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const meta = document.createElement("div");
    meta.className = "movie-meta";
    [item.year, item.genre, ...(item.country ? [item.country] : []), `⭐ ${item.rating}`].forEach((value) => {
        const item = document.createElement("span");
        item.textContent = value;
        meta.append(item);
    });

    details.append(title, meta);
    card.append(poster, details);
    catalog.append(card);
    });
}

const tvShows = [
    { title: "Panchayat", year: 2020, genre: "Comedy-Drama", rating: "8.0", country: "India", poster: "cPPhduQk1eX0MAE2JDaQRh3UZB5.jpg" },
    { title: "Mirzapur", year: 2018, genre: "Crime", rating: "8.2", country: "India", poster: "p0qM8hhlMF5DuxHBzl2EZR6TehX.jpg" },
    { title: "Scam 1992: The Harshad Mehta Story", year: 2020, genre: "Drama", rating: "9.5", country: "India", poster: "cBVPwBSVNSVtQocQfyHPFqoIohj.jpg" },
    { title: "Kota Factory", year: 2019, genre: "Drama", rating: "8.2", country: "India", poster: "fMBookmwL6HjIgIVTjQ6EMr3pCH.jpg" },
    { title: "Delhi Crime", year: 2019, genre: "Crime", rating: "7.8", country: "India", poster: "xkpkTj6KGsjSaet0VQaq0aTn31D.jpg" },
    { title: "Farzi", year: 2023, genre: "Crime", rating: "8.2", country: "India", poster: "cTS86RwEBIDgCgUmjWQTSoPsK6p.jpg" },
    { title: "Aspirants", year: 2021, genre: "Drama", rating: "8.1", country: "India", poster: "lG8wK40jH4EX6dbVFI1fzw2E96N.jpg" },
    { title: "Paatal Lok", year: 2020, genre: "Crime", rating: "7.8", country: "India", poster: "duaaazbB49iKK4TMvekR3fQIVhU.jpg" }
];

renderCatalog(movieCatalog, movies);
renderCatalog(tvShowCatalog, tvShows);

document.querySelectorAll(".poster img, .movie-poster img").forEach((image) => {
    const showFallback = () => {
        const poster = image.parentElement;
        poster.classList.add("poster-fallback");
        poster.dataset.title = image.alt || "Poster unavailable";
        image.remove();
    };

    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) {
        showFallback();
    }
});
