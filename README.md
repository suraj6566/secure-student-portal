# Secure Student Portal

Secure Student Portal is a full stack student management application built using React, TypeScript, Node.js, Express, and MongoDB.
The project includes student registration, login validation, CRUD operations, and a double AES encryption mechanism for securing student data before storing it in MongoDB.

The main purpose of this project is to demonstrate secure data handling between frontend and backend using CryptoJS encryption.

---

# Tech Stack

Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* React Hook Form
* Axios
* React Toastify

Backend

* Node.js
* Express
* TypeScript
* MongoDB
* Mongoose
* CryptoJS

---

# Features

* Login form with backend authentication
* Default demo admin login
* Student registration form
* Create student record
* Read student list
* Update student details
* Delete student record
* Duplicate email prevention
* Responsive dashboard UI
* Toast notifications
* Double AES encryption
* Local MongoDB integration

---

# Encryption Implementation

This project uses two levels of AES encryption.

## Frontend Encryption

Before sending student data to the backend, the frontend encrypts the complete form object using CryptoJS AES encryption.

## Backend Encryption

The backend receives the already encrypted data and applies another AES encryption layer before storing it in MongoDB.

## Data Fetch Flow

While fetching student data:

* Backend removes only one encryption layer
* Frontend receives encrypted data
* Frontend decrypts the final layer and displays original student information

Because of this flow, all student records remain encrypted inside MongoDB.

---

# API Routes

| Method | Route            | Description      |
| ------ | ---------------- | ---------------- |
| POST   | /api/login       | Authenticate demo admin or registered student |
| POST   | /api/register    | Create student   |
| GET    | /api/students    | Get all students |
| PUT    | /api/student/:id | Update student   |
| DELETE | /api/student/:id | Delete student   |

Demo login:

```text
Email: admin@example.com
Password: admin123
```

Registration rejects duplicate student emails with `Email already registered`.

---

# Project Structure

```text
secure-student-portal/
├── client/
├── server/
└── README.md
```

Frontend contains:

* components
* services
* utils
* types

Backend contains:

* controllers
* models
* routes
* utils

---

# MongoDB

The project uses local MongoDB.

Connection:

```bash
mongodb://127.0.0.1:27017/student_portal
```

---

# Application Screens

* Login Panel
* Student Registration Form
* Student Directory Table
* Edit/Delete Actions

---

# Screenshots

Create a folder named:

```text
screenshots
```

inside the root project folder.

---

# Running the Project

Start Backend

```bash
cd server
npm run dev
```

Start Frontend

```bash
cd client
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Screenshots

All project screenshots are available inside the `screenshots` folder.


# Result

This project successfully demonstrates:

* Full stack CRUD operations
* TypeScript integration
* Secure AES encryption flow
* Client-server communication
* MongoDB data persistence
* Responsive frontend design

# Environment Configuration

The backend uses the actual `server/.env` file with this configuration:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/student_portal
BACKEND_SECRET_KEY=BACKEND_SECRET_KEY
FRONTEND_SECRET_KEY=FRONTEND_SECRET_KEY
```
