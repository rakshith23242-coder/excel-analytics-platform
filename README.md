# Excel Analytics Platform

## About
Excel Analytics Platform is a MERN-stack application that enables users to upload Excel files, parse and preview the data, and (later) generate interactive 2D/3D visualizations. It includes user authentication (JWT), upload history, and a responsive dashboard with a styled Tailwind table for previewing parsed data. This repository contains Week 1 and Week 2 milestones: project setup, authentication, file upload, and Excel parsing with SheetJS.

## Features
- User & Admin authentication (JWT)
- Excel (.xls/.xlsx) file upload via Multer
- Excel parsing using SheetJS (xlsx)
- Styled Tailwind preview table for parsed data
- Upload history per user
- Protected dashboard for logged-in users only

## Tech Stack
- Frontend: React, Vite, Tailwind CSS, React Router, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), Multer, SheetJS (xlsx)
- Auth: JWT, bcryptjs

## Setup Instructions

### Backend
```bash
cd backend
npm install
# create .env with values from backend/.env.example
# Example .env:
# MONGO_URI=your_mongodb_atlas_connection_string
# JWT_SECRET=some_secure_secret
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# create a .env file with VITE_API_URL=http://localhost:5000
npm run dev
```

## Screenshots
### Login Page
![Login Screenshot](docs/login.png)

### Dashboard
![Dashboard Screenshot](docs/dashboard.png)

### Data Preview Table
![Data Table Screenshot](docs/data-table.png)

---
## Push to GitHub (one-line)
After creating a repository named `excel-analytics-platform` under your GitHub account `rakshith23242-coder`, run:

```bash
bash push.sh YOUR_GITHUB_TOKEN
```

Replace `YOUR_GITHUB_TOKEN` with a Personal Access Token that has `repo` scope.

---
