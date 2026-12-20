# TaskFlow MERN

A beginner-friendly MERN task manager with a React + Vite frontend, Express API, and MongoDB.

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- MongoDB Atlas account (or local MongoDB)
- VS Code

## 1. Configure MongoDB
1. Open `backend/.env.example`.
2. Copy it to a new file named `backend/.env`.
3. Put your MongoDB connection string after `MONGO_URI=`.
4. Replace `<username>` and `<password>` with your MongoDB database user credentials.
5. Make sure the Atlas Network Access list permits your current IP address.

Example:
`MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.example.mongodb.net/taskflow?retryWrites=true&w=majority`

Do not upload or share `backend/.env`.

## 2. Start the backend
Open a VS Code terminal:
```powershell
cd backend
npm install
npm run dev
```
Expected:
- `MongoDB connected successfully`
- `TaskFlow API running at http://localhost:5000`

Check `http://localhost:5000/api/health`.

## 3. Start the frontend
Open a SECOND VS Code terminal at the project root:
```powershell
cd frontend
npm install
npm run dev
```
Open the URL Vite prints (normally `http://localhost:5173`).

## API
- `GET /api/health` - API status
- `GET /api/tasks` - list tasks
- `POST /api/tasks` - create task (`title`, optional `description`)
- `PATCH /api/tasks/:id` - update task (`title`, `description`, `completed`)
- `DELETE /api/tasks/:id` - delete task

## Troubleshooting
- If the backend says MongoDB connection failed, check `backend/.env`, Atlas database user/password, and Network Access.
- If port 5000 is busy, change `PORT` in `backend/.env`.
- Keep both terminals running: one for backend and one for frontend.
## Features
- Create new tasks
- View all tasks
- Update task completion status
- Delete tasks
- Filter tasks by All, Active, and Completed
- Track task completion progress
- Store data in MongoDB Atlas
- Data persists after page refresh

## Project Structure
- backend/ - Express API and MongoDB models
- frontend/ - React user interface
- README.md - Project documentation
- README.md - Project documentation

## Screenshots

### Home Page
![TaskFlow Home Page](c:\Users\AKHIL\OneDrive\Pictures\Screenshots\Screenshot 2026-12-20 105822.png)

### Tasks Dashboard
![TaskFlow Tasks](c:\Users\AKHIL\OneDrive\Pictures\Screenshots\Screenshot 2026-12-20 105929.png)

### Completed Tasks
![Completed Tasks](c:\Users\AKHIL\OneDrive\Pictures\Screenshots\Screenshot 2026-12-20 105947.png)
