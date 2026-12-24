# Web Gazette

A small news-reader application built with **Node.js, Express and browser-side JavaScript**. The browser sends a search query to an Express API, which communicates with NewsAPI using a server-side credential.

## Features

- Search news using a query string.
- Request paginated results through the application API.
- Keep the NewsAPI credential on the server rather than exposing it to browser code.
- Validate request parameters and apply an upstream request timeout.

## Requirements

- Node.js 18 or newer
- npm
- A NewsAPI key

## Setup

```bash
git clone https://github.com/harshit2k9/webgazette.git
cd webgazette
npm install
```

Set the API key in your shell environment (do not commit it):

```bash
# macOS / Linux
export NEWS_API_KEY="your_api_key"

# PowerShell
$env:NEWS_API_KEY="your_api_key"
```

Start the application:

```bash
npm start
```

Open `http://localhost:8080` in your browser.

## API

```http
GET /api?q=technology&page=1
```

The endpoint accepts a search query and page number. The server validates these values and returns a generic provider error instead of exposing upstream implementation details.

## Configuration and security

- Store `NEWS_API_KEY` in the runtime environment.
- Never place provider credentials in client-side JavaScript or commit them to Git.
- If a credential was ever committed, rotate it with the provider. Removing it from the latest commit does not remove it from Git history.

## Known limitations and next steps

This is a small application, not a hardened public API service. Before exposing it to untrusted traffic, add rate limiting, caching, monitoring, automated route/browser tests and provider-usage controls. Confirm the current NewsAPI plan and usage terms before deployment.

## License

No license is currently declared.