# Backend Setup

This is the backend server for the Preference Submission Form project.

## Tech Stack

- **React** (Frontend)
- **Express.js** (Backend)
- **MongoDB + Mongoose** (Database)

## Features

This backend provides 3 API endpoints:

- **POST /** → Create a new entry
- **PUT /** → Update an existing entry
- **DELETE /** → Delete an existing entry

Server runs on:

```bash
http://localhost:3000
```

---

## Setup Instructions

### 1. Open backend folder in terminal

```bash
cd backend
```

---

### 2. Install dependencies

Run:

```bash
npm install
```

---

### 3. Create `.env` file

Inside the `backend` folder, create a `.env` file and add your MongoDB connection string like this:

```env
Mongoose_URL='mongodb+srv://<username>:<password>@cluster0.dopcir3.mongodb.net/form?appName=Cluster0/'
```

Replace:

- `<username>` with your MongoDB username
- `<password>` with your MongoDB password

---

### 4. Start the backend server

Run:

```bash
node index.js
```

The server will start on:

```bash
http://localhost:3000
```

---

## API Endpoints

### Create Entry

```http
POST /
```

Creates a new form entry.

---

### Update Entry

```http
PUT /
```

Updates an existing entry using `rollno`.

---

### Delete Entry

```http
DELETE /
```

Deletes an entry using `rollno`.

---

## Notes

Make sure MongoDB Atlas network access allows your IP address, otherwise database connection may fail.