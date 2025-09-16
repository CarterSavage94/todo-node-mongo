# Todo App (Node.js + Express + MongoDB)

Simple Todo application with a REST API (Express + Mongoose) and a minimal frontend.

## Features
- Create, read, update, delete todos
- MongoDB (local or Atlas) via Mongoose
- Minimal frontend (HTML + fetch)

## Quick start (local)
1. Install Node.js (v18+ recommended).
2. Copy `.env.example` to `.env` and set `MONGODB_URI`.
3. Install dependencies:
```bash
npm install
```
4. Start the app:
```bash
npm run dev
```
5. Open `http://localhost:3000`

## How to push to GitHub
1. Create a new repo on GitHub (via website) — don't initialize with README.
2. Run:
```bash
git init
git add .
git commit -m "Initial commit - todo app"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<REPO_NAME>.git
git push -u origin main
```
Or use the `gh` CLI:
```bash
gh repo create <YOUR_USERNAME>/<REPO_NAME> --public --source=. --push
```

