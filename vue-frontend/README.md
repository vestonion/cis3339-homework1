# CIS 3339 Homework 1: Student Management System

A full-stack student management application built with Vue 3, Express, and MongoDB Community Edition.

## Features

- Add, search for, and delete students
- Add, list, and delete courses
- Enroll students in courses and view each course’s roster
- Reject duplicate student IDs, course IDs, and enrollments
- Remove related enrollments when a student or course is deleted
- Store records in MongoDB so they remain available after the server restarts

## Technology

- Vue 3 Composition API
- Vue Router
- Pinia
- Node.js and Express
- MongoDB Community Edition with Mongoose

## Requirements

Install Node.js with npm and MongoDB Community Edition. MongoDB must be running locally.

## Environment configuration

The repository root contains the submitted `.env` file with this local MongoDB connection string:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
```

This local configuration contains no database password or cloud credentials. On startup, the application creates the required collections and indexes. No manual database creation, migration, import, or seed command is needed.

## Install dependencies

Run these commands from the repository root:

```bash
npm install --prefix backend
npm install --prefix vue-frontend
```

## Start MongoDB

On Windows, check whether the MongoDB service is running:

```text
sc query MongoDB
```

If it is stopped, start the MongoDB service from Windows Services, or run this command from an Administrator Command Prompt:

```text
net start MongoDB
```

## Build and run the production application

From the repository root, build the Vue application and start the Express server:

```bash
npm run build
npm start
```

Open the application at:

```text
http://localhost:3000
```

Express serves the Vue production build. Vue Router routes, including `/courses` and `/enrollments`, work when users refresh those pages.

## Development mode

For development, start the backend in one terminal:

```bash
npm --prefix backend start
```

Start the Vite development server in a second terminal:

```bash
npm --prefix vue-frontend run dev
```

Open the Vite URL printed in the second terminal, usually `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | List students |
| GET | `/api/students?name=John` | Search for a student by name |
| POST | `/api/students` | Add a student |
| DELETE | `/api/students/:studentId` | Delete a student and their enrollments |
| GET | `/api/courses` | List courses |
| POST | `/api/courses` | Add a course |
| DELETE | `/api/courses/:courseId` | Delete a course and its enrollments |
| GET | `/api/enrollments?courseId=CIS%203339` | List enrollments for a course |
| POST | `/api/enrollments` | Enroll a student in a course |
| GET | `/api/health` | Check server and database status |

## Data integrity

Student IDs and course IDs must be unique. Each enrollment references an existing MongoDB student and course. A unique compound index prevents duplicate student-course pairs. Deleting a student or course also deletes its related enrollments.