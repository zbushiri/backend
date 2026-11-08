const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(cors());

/* Trailer data */
const trailers = [
  {
    _id: 1,
    title: "Fall 2026 Anime Season",
    type: "Season Preview",
    release: "Fall 2026",
    description: "Check out our full Fall line-up!",
    main_image: "fall-2026.jpg",
    video_url: "https://www.youtube.com/embed/zjTA2uE_y_8"
  },
  {
    _id: 2,
    title: "Black Clover Season 2",
    type: "Action Fantasy",
    release: "2026",
    description: "Asta and the Black Bulls are back!",
    main_image: "black-clover.jpg",
    video_url: "https://www.youtube.com/embed/Y7sQPj1moTw"
  },
  {
    _id: 3,
    title: "Summer 2026 Anime Season",
    type: "Season Preview",
    release: "Summer 2026",
    description: "Check out our full Summer line-up!",
    main_image: "summer-2026.jpg",
    video_url: "https://www.youtube.com/embed/DWM2IfkzLHo"
  },
  {
    _id: 4,
    title: "Re:ZERO Season 4",
    type: "Fantasy",
    release: "2026",
    description: "Re:ZERO returns to Crunchyroll this Spring!",
    main_image: "rezero.jpg",
    video_url: "https://www.youtube.com/embed/jVl4bY81iIs"
  },
  {
    _id: 5,
    title: "Spring 2026 Anime Season",
    type: "Season Preview",
    release: "Spring 2026",
    description: "Check out the Spring 2026 lineup!",
    main_image: "spring-2026.jpg",
    video_url: "https://www.youtube.com/embed/7Wc6ugY3meg"
  },
  {
    _id: 6,
    title: "Frieren Season 2",
    type: "Fantasy Adventure",
    release: "2026",
    description: "Frieren returns for a new season!",
    main_image: "frieren.jpg",
    video_url: "https://www.youtube.com/embed/EOMVXqH9DSg"
  },
  {
    _id: 7,
    title: "My Hero Academia: Vigilantes",
    type: "Superhero Action",
    release: "2026",
    description: "More superhero action is coming to Crunchyroll!",
    main_image: "vigilantes.jpg",
    video_url: "https://www.youtube.com/embed/WSAbTZuGmW4"
  },
  {
    _id: 8,
    title: "DAN DA DAN Season 2",
    type: "Supernatural Action",
    release: "2025",
    description: "The supernatural adventure continues!",
    main_image: "dandadan.jpg",
    video_url: "https://www.youtube.com/embed/0G7HX16YTLU"
  }
];

/* Sends all trailers */
app.get("/api/trailers", (req, res) => {
  res.send(trailers);
});

/* Starts the server */
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log("Server is up and running");
});
