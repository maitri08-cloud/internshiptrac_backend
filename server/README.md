# Internship Tracker Backend API

A RESTful API built with Node.js, Express, and MongoDB for tracking internship applications.

## Features

- User Authentication (JWT)
- Protected Routes
- Internship CRUD
- Dashboard Stats
- Filtering & Search

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

## API Endpoints

### Auth
POST /api/auth/register  
POST /api/auth/login  

### Internships
GET /api/internships  
POST /api/internships  
PUT /api/internships/:id  
DELETE /api/internships/:id  
GET /api/internships/stats  

## Setup

1. Clone repo
2. npm install
3. Add .env file
4. npm run dev
