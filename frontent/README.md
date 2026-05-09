# Frontend Setup

This is the frontend for the **Preference Submission Form** project.

Built using:

- **React**
- **Vite**
- **Axios**

## Features

- Submit preference form
- View submitted data
- Update existing preferences
- Delete submitted entry
- Stores form data in localStorage
- Connects to backend API running on **port 3000**

---

## Setup Instructions

### 1. Open frontend folder in terminal

```bash
cd frontend
```

---

### 2. Install dependencies

Run:

```bash
npm install
```

---

### 3. Start development server

Run:

```bash
npm run dev
```

Frontend will start on:

```bash
http://localhost:5173
```

---

## Backend Requirement

Make sure backend server is running before starting frontend.

Backend should run on:

```bash
http://localhost:3000
```

The frontend sends requests to:

- **POST /** → Create new entry
- **PUT /** → Update existing entry
- **DELETE /** → Delete entry

---

## Project Structure

```bash
frontend/
│── src/
│   ├── App.jsx
│   ├── App.css
│── public/
│── package.json
```

---

## Notes

If frontend cannot connect to backend, check:

- Backend server is running
- Backend port is **3000**
- CORS is enabled in Express server

Example in backend:

```js
app.use(cors());
```

---

## Built With React + Vite

This project uses **Vite** for fast development and hot module replacement (HMR).