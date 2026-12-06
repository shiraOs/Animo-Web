# Animo web app

Use Node.js 22.12 or later in the Node 22 series, or Node.js 24 or later.

From the app directory, run `npm ci` to install dependencies.

- `npm start` serves the app on port 3000.
- `npm run dev` serves the app on port 3001.
- `npm run build` generates a production build in `build/`.
- `npm test` runs the frontend test suite.

The frontend still reads `REACT_APP_BACKEND_URL` and
`REACT_APP_FRONTEND_URL` from the environment or a local Vite `.env` file.
These values are exposed to the browser, so keep secrets out of them.
