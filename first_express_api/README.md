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
- `GET /api/items` — list all items
- `GET /api/items?type=link` — filter items by type (`note` or `link`)
- `GET /api/items/:id` — get an item by ID
