# Full Stack Web Application with Authentication & Dashboard

## 📌 Project Overview
This project is a full-stack web application built as part of a Frontend Developer Internship assignment.  
It includes secure user authentication, protected routes, and a dashboard where users can manage tasks.

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Basic CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

### Authentication & Security
- JWT (JSON Web Tokens)
- bcrypt for password hashing
- Protected routes using middleware

---

## ✨ Features

- User registration & login
- JWT-based authentication
- Protected dashboard access
- Create, read, update, and delete tasks
- Logout functionality
- Clean and scalable project structure

---

## 📂 Project Structure

Frontend Task/
├── backend/
│ ├── config/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ └── api/
│ └── App.jsx
│
└── README.md

---

## 🚀 How to Run the Project Locally

### 1️⃣ Backend Setup
```bash
cd backend
npm install
npm start

Backend runs on:
http://localhost:4000


Frontend Setup:
cd frontend
npm install
npm run dev


Frontend runs on:
http://localhost:5173

🔐 API Endpoints
Authentication

POST /api/auth/register – Register user

POST /api/auth/login – Login user

Profile

GET /api/profile – Get logged-in user profile (Protected)

Tasks

POST /api/tasks – Create task

GET /api/tasks – Get tasks

PUT /api/tasks/:id – Update task

DELETE /api/tasks/:id – Delete task

📈 Scalability & Improvements

Modular backend architecture

Stateless JWT authentication

Can be extended with:

Role-based access control

Pagination & filtering

Docker deployment

Cloud hosting (AWS, Vercel, Render)

👤 Author

Lakshay Sharma