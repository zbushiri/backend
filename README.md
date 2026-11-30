# Cozy Corner Backend

This Express server provides trailer and Anime Shelf data for the Cozy Corner React site.

## Run

```bash
npm install
npm start
```

Open `http://localhost:3001` to view the API page.

## Requests

- `GET /api/trailers` returns all trailers.
- `GET /api/anime` returns the Anime Shelf.
- `POST /api/anime` validates and adds an anime.
- `PUT /api/anime/:id` validates and edits an anime.
- `DELETE /api/anime/:id` deletes an anime.
