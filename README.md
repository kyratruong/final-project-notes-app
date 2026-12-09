# Notes App

A React app built with Vite, React Router, Tailwind CSS, and Context. Notes and
the selected light/dark theme are stored in `localStorage`.

## Note data model

Notes are stored as an array of objects with this shape:

| Field       | Type   | Description                                            |
| ----------- | ------ | ------------------------------------------------------ |
| `id`        | string | Unique ID used in the note URL                         |
| `title`     | string | Note title; may be empty                               |
| `content`   | string | Note body; may be empty                                |
| `updatedAt` | number | Unix timestamp in milliseconds, refreshed on each edit |

Example:

```json
{
  "id": "3f2b...",
  "title": "Groceries",
  "content": "Milk, eggs",
  "updatedAt": 1733600000000
}
```

The notes array is stored under the `notes` localStorage key, and the theme is
stored under `theme`.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` to create the production build and `npm run preview` to
serve it locally.

## Deploy to Netlify

Deploy this repository with the Netlify build command `npm run build` and
publish directory `dist`. The `public/_redirects` file forwards direct links
and refreshes to the Vite app so React Router can resolve note URLs.

## AI use note

AI USE

AI was utilized in to stylize the notes app with Tailwind CSS, help locate errors and suggest debugging methods, editing in the README file, and deploying the project to Netlify, adding a public/\_redirects file containing /\* /index.html 200.

HOW THE CODE WORKS

I have added comments to the files, next to the lines of code that explains.
