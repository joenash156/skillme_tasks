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
- `GET /api/items` — list all items; optionally filter with `?type=note` or `?type=link`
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
