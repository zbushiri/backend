# Cozy Corner Backend

This Express server provides trailer data and a persistent MongoDB Anime Shelf
for the Cozy Corner React site.

## Run

```bash
npm install
npm start
```

Create a `.env` file before running locally:

```text
MONGO_URI=your_mongodb_connection_string
```

Open `http://localhost:3001` to view the API page.

## Requests

- `GET /api/trailers` returns all trailers.
- `GET /api/anime` returns the Anime Shelf from MongoDB.
- `POST /api/anime` validates and saves an anime in MongoDB.
- `PUT /api/anime/:id` validates and edits an anime in MongoDB.
- `DELETE /api/anime/:id` deletes an anime from MongoDB.

Anime text is validated with Joi. Optional pictures are uploaded to
`public/images` and their filenames are stored with the anime document.
