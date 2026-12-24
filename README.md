# Web Gazette

A small Express-backed news reader. The browser requests a search term and page; the server calls NewsAPI using a server-side key.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Set `NEWS_API_KEY` in the environment.
4. Run `npm start` and open `http://localhost:8080`.

Never put the NewsAPI key in browser JavaScript or commit it to Git. Rotate the previously exposed key in the original client before deploying this branch.

## API

`GET /api?q=technology&page=1`

The server validates the query and page, applies a request timeout, and returns a generic provider error rather than exposing upstream details.

## Remaining production work

Add rate limiting, caching, monitoring, automated route/browser tests, and a provider-usage budget. This is a small legacy project; do not expose the proxy to untrusted traffic without those controls.
