# CloudVault API

A small Express API for browsing sample notes and links.

## Run locally

```sh
npm install
npm run dev
```

The server runs at `http://localhost:3000`.

## Endpoints

- `GET /` — API status
- `GET /api/items` — list items; supports `?type=note`, `?search=react`,
  `?page=1&limit=10` (or combine filters); the response includes `page`,
  `limit`, `total`, and `items`
- `GET /api/items/:id` — get an item by ID
- `POST /api/items` — create an item
- `PUT /api/items/:id` — replace an item's title, type, and content
- `DELETE /api/items/:id` — delete an item

Create and update requests use a JSON body:

```json
{
  "title": "Docker Basics",
  "type": "link",
  "content": "https://docs.docker.com/get-started/"
}
```

Titles are required and may be up to 100 characters. `type` must be `note` or
`link`; for links, `content` must start with `http`. Invalid bodies return
`400`, and requests for an item ID that does not exist return `404`.

Items are stored in `vault.db` using SQLite and persist across server restarts.
The database is created automatically and starts with the sample items above.
Pagination defaults to page 1 with 10 items per page; the maximum page size is
50. Invalid pagination values return `400`.
