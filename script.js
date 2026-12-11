
const artists = [
  {
    name: "Vnas",
    genre: "Armenian Rap",
    image: "https://i.scdn.co/image/ab6761610000e5eb21b8d910501647807b4f1e81",
    bio: "Vnas-ը հայկական հիփ-հոփ արտիստ է։",
    songs: ["Mahana", "TheQ", "Chem karum qnem", "Chka garun"],
    channel: "https://www.youtube.com/@VnasVVV"
  },
  {
    name: "Kar",
    genre: "Armenian Rap",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGNmv09U8J7J9GD0nORJGsTCG77XrM6ReEkiFd7Ephpg&s=10",
    bio: "Kar-ը հայկական ռեփի արտիստ է։",
    songs: ["Inchna", "Nervi Vra", "Nuynn a Sagh", "Sev Guyni Shorer"],
    channel: "https://www.youtube.com/@karrrofficial"
  },
  {
    name: "Stteppoo",
    genre: "Armenian Rap",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZLCPnnTaFowvOD7CElzwjBXq-cl9NvkNL_RVY7rEV0g&s=10",
    bio: "Stteppoo-ն հայկական ռեփի արտիստ է։",
    songs: ["Stteppoo & Shelby"],
    channel: "https://www.youtube.com/results?search_query=Stteppoo"
  },
  {
    name: "Shelby",
    genre: "Armenian Rap",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSByuuYaB8JeQiJ513teZO6XX1WCg9MoeLh5DlV7tVWrA&s=10",
    bio: "Shelby-ն հայկական ռեփի արտիստ է։",
    songs: ["Stteppoo & Shelby"],
    channel: "https://www.youtube.com/results?search_query=Shelby+Armenian+Rap"
  },
  {
    name: "47",
    genre: "Armenian Rap",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR75sMtP8c2AkG8kUdCMTh3eC51FU07o0R3gzkmCH2ufQ&s=10",
    bio: "47-ը հայկական ռեփ արտիստ է։",
    songs: [],
    channel: "https://www.youtube.com/channel/UCsyYM_3R6q5I9wRo6iRf0ig"
  },
  {
    name: "Misho",
    genre: "Armenian Rap",
    image: "https://i.ytimg.com/vi/_2iViFJo6PQ/hqdefault.jpg",
    bio: "Միշոն հայկական ռեփի հայտնի ներկայացուցիչներից է։",
    songs: [],
    channel: "https://www.youtube.com/results?search_query=Misho+Armenian+rapper"
  },
  {
    name: "Lyov",
    genre: "Armenian Rap",
    image: "lyov.jpg",
    bio: "Lyov-ը հայկական հիփ-հոփ արտիստ է։",
    songs: ["Ova", "Gesh", "PARZ", "131/333", "Tang"],
    channel: "https://www.youtube.com/@Lyov_333"
  },
  {
    name: "JLC",
    genre: "Armenian Rap",
    image: "jlc.jpg",
    bio: "JLC-ը հայկական ռեփի արտիստ է։",
    songs: ["Qaylum Em", "Hasarak", "Asa Vatna", "Aferist", "Tariq Ka"],
    channel: "https://www.youtube.com/@Vrejo_JLC"
  },
  {
    name: "Davo (SVC11)",
    genre: "Armenian Rap",
    image: "davo.jpg",
    bio: "Davo-ն Vrdo-ի հետ համատեղ ռեփ կատարող արտիստ է։",
    songs: [],
    channel: "https://youtube.com/playlist?list=PLApM3tvHh6qk&si=A6cHTXFA6ZSn1J9v"
  },
  {
    name: "Vrdo (SVC11)",
    genre: "Armenian Rap",
    image: "vrdo.jpg",
    bio: "Vrdo-ն Davo-ի հետ համատեղ ռեփ կատարող արտիստ է։",
    songs: [],
    channel: "https://youtube.com/playlist?list=PLApM3tvHh6qk&si=A6cHTXFA6ZSn1J9v"
  }
];

const grid = document.getElementById("artistGrid");
const modal = document.getElementById("artistModal");

function showArtists(list) {
  grid.innerHTML = "";

  list.forEach(artist => {
    const card = document.createElement("div");
    card.className = "artist-card";

    card.innerHTML = `
      <img src="${artist.image}" alt="${artist.name}">
      <div class="artist-info">
        <h3>${artist.name}</h3>
        <p>${artist.genre}</p>
      </div>
    `;

    card.addEventListener("click", () => openArtist(artist));
    grid.appendChild(card);
  });
}

function openArtist(artist) {
  document.getElementById("modalImage").src = artist.image;
  document.getElementById("modalName").textContent = artist.name;
  document.getElementById("modalBio").textContent = artist.bio;

  const songs = document.getElementById("modalSongs");
  songs.innerHTML = "";

  artist.songs.forEach(song => {
    const link = document.createElement("a");
    link.className = "song-link";
    link.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(artist.name + " " + song)}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "▶ " + song;
    songs.appendChild(link);
  });

  const channel = document.createElement("a");
  channel.className = "song-link";
  channel.href = artist.channel;
  channel.target = "_blank";
  channel.rel = "noopener";
  channel.textContent = "Բացել YouTube էջը ↗";
  songs.appendChild(channel);

  modal.style.display = "block";
}

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

modal.addEventListener("click", event => {
  if (event.target === modal) modal.style.display = "none";
});

document.getElementById("search").addEventListener("input", event => {
  const value = event.target.value.toLowerCase();

  showArtists(artists.filter(artist =>
    artist.name.toLowerCase().includes(value)
  ));
});

showArtists(artists);
