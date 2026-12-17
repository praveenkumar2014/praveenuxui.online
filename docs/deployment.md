# Deployment

This project is a dependency-free Node.js static-file server. It listens on
port `3001` by default; set `PORT` to change it.

## Run locally

The package manifest supports Node.js 18 or newer. The checked-in container
and CI configurations use Node.js 22:

```sh
npm run build
PORT=3001 npm start
```

Open <http://localhost:3001>.

## Run in a container

Build and start the app with Docker Compose:

```sh
docker compose up --build
```

The site is available at <http://localhost:3001>. The image runs as the
unprivileged `node` user and has an HTTP health check for `/`.

## Continuous integration

The GitHub Actions workflow runs the project build, starts the server on
port `3001`, waits for an HTTP response, then runs the existing tests against
that server. It needs no package installation, secrets, or external services.

The repository does not configure a hosting provider or perform deployments.
