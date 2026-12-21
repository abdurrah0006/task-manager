# Task Manager

Task Manager is a shared project board with drag-and-drop tasks, comments and live notifications.

[Live site](https://abdurrah0006.github.io/task-manager/) · [Render API health](https://task-manager-api-as3r.onrender.com/api/health) · [Case study](https://abdurrah0006.github.io/#/projects/task-manager)

![Task Manager preview](screenshots/cover.webp)

## What it does

A board groups tasks by status. A teammate can move a task, discuss it and see other team members’ changes arrive.

- Project boards
- Drag-and-drop tasks
- Comments
- Notifications
- Live updates

## Technology

`React` · `Vite` · `Express` · `Node.js` · `MongoDB` · `Socket.IO`

React handles the board and task controls. Express persists changes in MongoDB and Socket.IO delivers updates to connected teammates.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
cd "frontend"
npm ci --legacy-peer-deps
npm run dev
```

Open the address printed by Vite. Run `npm run build` to produce a production build.

## API setup

In a separate terminal, install the server with Node.js 24 and create a local configuration file.

```sh
cd "backend"
npm ci --legacy-peer-deps
cp .env.example .env
# Configure the values before starting the API
npm start
```

Set MONGO_URI to a development database. Use a unique JWT_SECRET and set CLIENT_URL to your frontend origin. The local frontend expects the API on port 5000.

## Hosting

GitHub Actions builds the frontend with the public `API_ORIGIN` repository variable set to [https://task-manager-api-as3r.onrender.com](https://task-manager-api-as3r.onrender.com/api/health). Render serves the API from `backend`. The allowed Pages origin is `https://abdurrah0006.github.io`. Server credentials belong in Render environment settings.

Render’s free service sleeps after 15 minutes without traffic. Allow about a minute for the first request. The frontend shows a connection message with a retry option.

## Database storage

The API reports its storage mode at [the health endpoint](https://task-manager-api-as3r.onrender.com/api/health). A 503 means the database connection is unavailable. Use fictional data only. Local file uploads can be lost when Render restarts.

For the hosted Atlas setup, save these backend environment variables in Render. Keep credentials out of Git and the Pages build.

- Set `DEMO_DATABASE` to `atlas`.
- Set `MONGO_URI` to the Atlas SRV connection string with `/portfolio_task_manager` before the query string. Grant the service user `readWrite` on that database only.
- Set `JWT_SECRET` to a unique, stable random secret.

The existing Render command `npm run demo` connects directly to the configured database. With Atlas selected, missing or mismatched settings stop startup. In `persistent` mode, records survive service sleep and redeploys. Temporary mode requires `DEMO_DATABASE=temporary` with no URI and discards its records on restart. Switching modes starts with the contents of the destination database. It does not copy the temporary demo records.

## Implementation notes

An incoming event and a local drag can affect the same card. Persistent task IDs keep the board tied to the correct record.

I learned to separate the visual response to a drag from the saved state other people will see.

## More screenshots

![Task Manager view 2](screenshots/view-1.webp)

![Task Manager view 3](screenshots/view-2.webp)

## Deployment

The Pages workflow publishes from `main`. [View the workflow](.github/workflows/pages.yml).
