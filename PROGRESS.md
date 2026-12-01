# Progress

## Project
Live Status Dashboard is a real-time service status page built with Node.js and Express. It will grow into a full DevOps project with Docker, PostgreSQL, GitHub Actions, Prometheus, Grafana, Minikube and Terraform on AWS.

## Part 1: Application (done)
1. Created the project folder and initialised a Git repository on the main branch.
2. Created package.json with npm init and installed Express.
3. Added .gitignore to keep node_modules out of Git.
4. Wrote index.js: an Express server on port 3000 that serves the public folder and exposes GET /api/status.
5. The /api/status endpoint returns JSON with updatedAt and a list of four services (Website, API, Database, Payments). The data is hard-coded for now.
6. Built the frontend in public/ (index.html, styles.css, app.js) in the style of a public status page: top bar, overall status banner, list of services, light and dark mode.
7. app.js fetches /api/status and refreshes every 10 seconds.
8. Committed using Conventional Commits and pushed to GitHub.

## Files
- index.js
- package.json and package-lock.json
- .gitignore
- public/index.html
- public/styles.css
- public/app.js

## Commands used
node index.js, npm init -y, npm install express, git init, git add, git commit, git remote add, git push

## Known limits
- Service data is hard-coded in index.js. There is no database yet.
- A 90-day uptime bar and an incident history are planned once real data exists.

## Next
Part 2: learn Docker basics, then run the app and PostgreSQL in containers.
