Project Name: Team Task Manager

Description:
A full-stack web application where users can create projects, assign tasks, and track progress with role-based access control.

Tech Stack:
Frontend: React.js, Vite, CSS
Backend: Node.js, Express.js
Database: MongoDB Atlas
Authentication: JWT
Deployment: Railway

Features:
- User signup and login
- Admin and Member role-based access
- Admin can create projects
- Admin can create and assign tasks
- Members can view assigned tasks
- Members can update task status
- Dashboard with total tasks, todo, in-progress, completed and overdue count
- REST APIs with MongoDB relationships

Folder Structure:
team-task-manager/
  backend/
  frontend/
  README.txt

How to Run Locally:

1. Backend Setup
cd backend
npm install
copy .env.example to .env
add your MongoDB connection string in MONGO_URI
npm run dev

2. Frontend Setup
cd frontend
npm install
copy .env.example to .env
npm run dev

Environment Variables:

Backend .env:
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=change_this_secret_key
FRONTEND_URL=http://localhost:5173

Frontend .env:
VITE_API_URL=http://localhost:5000/api

Important API Endpoints:
POST /api/auth/signup
POST /api/auth/login
GET /api/auth/users
GET /api/projects/dashboard
POST /api/projects
GET /api/projects
POST /api/tasks
GET /api/tasks
PATCH /api/tasks/:id/status
DELETE /api/tasks/:id

Role Access:
Admin:
- Create projects
- Create tasks
- Assign tasks
- Delete tasks
- View dashboard

Member:
- View assigned tasks
- Update task status
- View dashboard

Deployment Notes:
Deploy backend and frontend separately on Railway.
After backend deployment, add the backend live API URL in frontend environment variable:
VITE_API_URL=https://your-backend-url/api

After frontend deployment, add frontend live URL in backend environment variable:
FRONTEND_URL=https://your-frontend-url

Submission:
Live Application URL: add your deployed frontend URL
GitHub Repository Link: add your GitHub repository URL
README file: upload this README.txt
Demo Video: record login, project creation, task assignment, dashboard and status update
