## 🚀 Internship Tracker – Full Stack Web Application

A full-stack web application that helps students track internship applications in one place.
Users can register, login securely, and manage their internship applications with status tracking.

---

## 🌐 Live Demo

Frontend:
https://internshiptracf-6sx7iynoe-maitri08-clouds-projects.vercel.app

Backend API:
https://interntrac.onrender.com

---

## ✨ Features

* 🔐 User Authentication (Register & Login)
* 🔑 JWT-based Authorization
* 🧾 Add Internship Applications
* 📊 Track Application Status
* 🔍 Search Internships by Company
* 🎯 Filter by Status (Applied / Interview / Rejected / Offer)
* ✏️ Update Internship Details
* 🗑 Delete Internship Applications
* 📈 Internship Statistics Dashboard
* ☁️ Fully Deployed (Frontend + Backend)

---

## 🛠 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose

### Authentication

* JSON Web Tokens (JWT)
* bcryptjs (Password Hashing)

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

## 📁 Project Structure

```
internshiptracker
│
├── client (Frontend)
│   ├── src
│   │   ├── pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── api.js
│   │   └── App.jsx
│
└── server (Backend)
    ├── src
    │   ├── config
    │   │   └── db.js
    │   ├── controllers
    │   │   ├── authController.js
    │   │   └── internshipController.js
    │   ├── middleware
    │   │   └── authMiddleware.js
    │   ├── models
    │   │   ├── User.js
    │   │   └── Internship.js
    │   └── routes
    │       ├── authRoutes.js
    │       └── internshipRoutes.js
    │
    └── server.js
```

---

## 🔐 Authentication Flow

1. User registers with name, email, and password.
2. Password is securely hashed using bcrypt.
3. JWT token is generated after login.
4. Token is stored in localStorage.
5. Protected routes verify JWT before allowing access.

---

## 📡 API Endpoints

### Authentication

POST /api/auth/register
Register a new user.

POST /api/auth/login
Login and receive JWT token.

---

### Internships

GET /api/internships
Fetch all internships for logged-in user.

POST /api/internships
Create a new internship entry.

PUT /api/internships/:id
Update internship details.

DELETE /api/internships/:id
Delete internship entry.

GET /api/internships/stats
Get statistics of internship statuses.

---

## ⚙️ Environment Variables

Create a `.env` file inside the server folder:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## ▶️ Running the Project Locally

### Clone the repository

```
git clone https://github.com/yourusername/internshiptracker.git
```

---

### Backend Setup

```
cd server
npm install
npm run dev
```

---

### Frontend Setup

```
cd client
npm install
npm run dev
```

---

## 🎯 Future Improvements

* Dashboard charts for statistics
* Dark mode UI
* Pagination for internships
* Email notifications
* Role-based access control

---

## 👩‍💻 Author

Maitri Kulkarni
Computer Science Student | Full Stack Developer

---

## ⭐ If you like this project

Give the repository a ⭐ on GitHub!
