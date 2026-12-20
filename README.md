# TaskFlow MERN

A beginner-friendly MERN task manager with a React + Vite frontend, Express API, and MongoDB.

## Requirements
- Node.js 20.19+ or 22.12+
- MongoDB Atlas account (or local MongoDB)
- VS Code

## Features
- Create new tasks
- View all tasks
- Update task completion status
- Delete tasks
- Filter tasks by All, Active, and Completed
- Track task completion progress
- Store data in MongoDB Atlas
- Data persists after page refresh

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- Vite

## Configure MongoDB
1. Open `backend/.env.example`.
2. Copy it to `backend/.env`.
3. Add your MongoDB connection string after `MONGO_URI=`.
4. Replace the username and password with your database credentials.
5. Allow your current IP in MongoDB Atlas Network Access.

**Never upload your `backend/.env` file.**

## Run Backend

```powershell
cd backend
npm install
npm run dev
```

Backend URL: `http://localhost:5000`

## Run Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints
- `GET /api/health` - API status
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a task
- `PATCH /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Project Structure
- `backend/` - Express API and MongoDB models
- `frontend/` - React user interface
- `screenshots/` - Application screenshots
- `README.md` - Project documentation
## Screenshots

### 1. Home Page
![TaskFlow Home Page](https://raw.githubusercontent.com/agadiakhil-glitch/TaskFlow-MERN/main/screenshots/home.png)

### 2. Tasks Dashboard
![TaskFlow Tasks Dashboard](https://raw.githubusercontent.com/agadiakhil-glitch/TaskFlow-MERN/main/screenshots/tasks.png)

### 3. Completed Tasks
![TaskFlow Completed Tasks](https://raw.githubusercontent.com/agadiakhil-glitch/TaskFlow-MERN/main/screenshots/completed.png) 