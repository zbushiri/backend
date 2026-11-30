const express = require("express");
const cors = require("cors");
const Joi = require("joi");
const multer = require("multer");
const path = require("path");
const app = express();

/* Server setup */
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

/* Anime data */
const animeList = [
  {
    _id: 1,
    title: "Black Clover",
    genre: "Action Fantasy",
    year: 2017,
    description: "Asta works toward becoming the Wizard King even though he has no magic.",
    main_image: "black-clover.jpg"
  },
  {
    _id: 2,
    title: "Frieren",
    genre: "Fantasy Adventure",
    year: 2023,
    description: "Frieren begins a new journey while learning more about her former friends.",
    main_image: "frieren.jpg"
  },
  {
    _id: 3,
    title: "My Hero Academia: Vigilantes",
    genre: "Superhero Action",
    year: 2025,
    description: "Everyday heroes protect their neighborhood without official hero licenses.",
    main_image: "vigilantes.jpg"
  },
  {
    _id: 4,
    title: "DAN DA DAN",
    genre: "Supernatural Action",
    year: 2024,
    description: "Two students face aliens, spirits, and other strange supernatural threats.",
    main_image: "dandadan.jpg"
  }
];

/* Saves uploaded images */
const storage = multer.diskStorage({
  /* Stores images with the server images */
  destination: "public/images",
  /* Gives every uploaded image a unique name */
  filename: (req, file, done) => {
    done(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  /* Only accepts image files */
  fileFilter: (req, file, done) => {
    if (file.mimetype.startsWith("image/")) {
      done(null, true);
    } else {
      done(new Error("Please choose an image file."));
    }
  }
});

/* Checks anime form data */
const animeSchema = Joi.object({
  title: Joi.string().trim().min(2).max(60).required(),
  genre: Joi.string().trim().min(2).max(40).required(),
  year: Joi.number().integer().min(1900).max(2040).required(),
  description: Joi.string().trim().min(10).max(300).required()
});

/* Sends all trailers */
app.get("/api/trailers", (req, res) => {
  res.send(trailers);
});

/* Sends all anime */
app.get("/api/anime", (req, res) => {
  res.send(animeList);
});

/* Adds one anime */
app.post("/api/anime", upload.single("image"), (req, res) => {
  /* Joi checks the submitted text */
  const result = animeSchema.validate(req.body);

  /* Stops invalid anime from being added */
  if (result.error) {
    return res.status(400).send({ error: result.error.details[0].message });
  }

  /* Creates the new anime with an ID and image */
  const nextId = animeList.length
    ? Math.max(...animeList.map((anime) => anime._id)) + 1
    : 1;
  const anime = {
    _id: nextId,
    ...result.value,
    main_image: req.file ? req.file.filename : "anime-placeholder.svg"
  };

  /* Saves the anime and returns it to React */
  animeList.push(anime);
  res.status(201).send(anime);
});

/* Edits one anime */
app.put("/api/anime/:id", upload.single("image"), (req, res) => {
  const animeId = Number(req.params.id);
  const animeIndex = animeList.findIndex((anime) => anime._id === animeId);

  /* Makes sure the anime exists */
  if (animeIndex === -1) {
    return res.status(404).send({ error: "Anime not found." });
  }

  /* Uses the same Joi rules as the add form */
  const result = animeSchema.validate(req.body);
  if (result.error) {
    return res.status(400).send({ error: result.error.details[0].message });
  }

  /* Keeps the old image unless a new one was uploaded */
  const editedAnime = {
    _id: animeId,
    ...result.value,
    main_image: req.file ? req.file.filename : animeList[animeIndex].main_image
  };

  animeList[animeIndex] = editedAnime;
  res.status(200).send(editedAnime);
});

/* Deletes one anime */
app.delete("/api/anime/:id", (req, res) => {
  const animeId = Number(req.params.id);
  const animeIndex = animeList.findIndex((anime) => anime._id === animeId);

  /* Makes sure the anime exists */
  if (animeIndex === -1) {
    return res.status(404).send({ error: "Anime not found." });
  }

  const deletedAnime = animeList.splice(animeIndex, 1)[0];
  res.status(200).send(deletedAnime);
});

/* Sends upload errors */
app.use((error, req, res, next) => {
  res.status(400).send({ error: error.message });
});

/* Starts the server */
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log("Server is up and running");
});
