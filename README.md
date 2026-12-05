# yelpclone

An Express and MongoDB place-listing CRUD exercise with EJS views.

[Repository](https://github.com/MirzaAlbab/yelpclone)

## Features

- List and view places
- Create and edit place records
- Delete route and example seed route
- Mongoose place model

## Technology

`ejs` ^3.1.10 · `express` ^4.19.2 · `mongoose` ^8.4.1

## Getting started

Install Node.js and start a local MongoDB instance.

```bash
git clone https://github.com/MirzaAlbab/yelpclone.git
cd yelpclone
```

```bash
npm ci
export WRITE_TOKEN="$(openssl rand -hex 32)"
node app.js
```

Open [http://localhost:3000](http://localhost:3000). Review `app.js` to change the MongoDB connection or listening port.

## Development and checks

Run `npm test` for HTTP mutation-guard checks. Exercise authorized create, update, and delete flows against a disposable development database.

## Project structure

- `models/` — Data models
- `seeds/` — Development seed scripts
- `utils/` — Shared utilities
- `views/` — Server-rendered templates

## Project notes

The source connects to mongodb://127.0.0.1:27017/yelp_clone and listens on port 3000. Mutations require `Authorization: Bearer <WRITE_TOKEN>` with a private unpredictable token of at least 32 characters; missing configuration returns 503 and unauthorized writes return 403. The browser forms do not send this header, so CRUD through those forms is intentionally unavailable until user authentication and CSRF protection are implemented. Do not expose the token in client-side code. The public GET seeding endpoint was removed; seed data only through an explicit local script.

## License

Original project code is available under the [MIT License](LICENSE). Third-party libraries, templates, datasets, and assets retain their own terms and attribution.
