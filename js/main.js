let list = document.querySelector("#list");

let sliceMovies = movies.slice(0, 20); 

list.innerHTML = "";

sliceMovies.forEach(movie => {
  let li = document.createElement("li");
  li.classList.add("item");

  li.innerHTML = `
    <img 
      src="${movie.bigThumbnail}" 
      alt="${movie.Title}" 
      class="img__title" 
      width="100%" 
      height="300" 
      style="border-radius: 10px; object-fit: cover;"
    >
    <h2 class="movie__name">🎬 ${movie.FullTitle || movie.title}</h2>  
    <p class="movie__year"><b>📅 Year:</b> ${movie.year}</p> 
    <p class="movie__category"><b>🎭 Category:</b> ${movie.categories[0]}</p>   
    <a class="link" href="https://www.youtube.com/watch?v=${movie.youtubeId}" target="_blank" class="btn">
    ▶ Watch trailer
  </a>
  `;

  list.appendChild(li);
});
