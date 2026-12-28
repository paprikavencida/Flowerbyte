
// General functions

function hello() {
  alert("Welcome to Chroma Flower!");
}


// Footer

function updateYear() {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}


// Latest video

async function loadLatestVideo() {
  const section = document.getElementById("latest-video");

  if (!section) return;

  const videoUrl = section.dataset.videoUrl;

  const card = document.getElementById("latest-video-card");
  const thumbnail = document.getElementById("latest-video-thumbnail");
  const title = document.getElementById("latest-video-title");
  const author = document.getElementById("latest-video-author");

  if (!videoUrl || !card || !thumbnail || !title || !author) return;

  try {
    const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(videoUrl)}&format=json`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Não foi possível carregar o vídeo.");
    }

    const data = await response.json();

    card.href = videoUrl;

    thumbnail.src = data.thumbnail_url;
    thumbnail.alt = data.title;

    title.textContent = data.title;
    author.textContent = `${data.author_name} · YouTube`;

  } catch (error) {
    title.textContent = "Vídeo indisponível.";
    author.textContent = "Não foi possível carregar as informações.";
  }
}


// Initialize

document.addEventListener("DOMContentLoaded", () => {
  updateYear();
  loadLatestVideo();
});
