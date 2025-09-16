# RESOLUTE_TASK!

A full-stack student registration and login system built using **React + TypeScript**, **Node.js + Express + TypeScript**, and **MongoDB**. The application implements **two-level encryption** to securely handle sensitive data like passwords.

---

## ✅ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/RESOLUTE_TASK!.git
cd RESOLUTE_TASK!

make .env file 

MONGO_URI=mongodb://localhost:27017/studentdb
JWT_SECRET=my_jwt_secret
FRONTEND_SECRET_KEY=my_frontend_secret
BACKEND_SECRET_KEY=my_backend_secret



First Level Encryption (Frontend):

Password is encrypted using FRONTEND_SECRET_KEY before being sent to the backend.

Second Level Encryption (Backend):

Password is decrypted on the backend.

The decrypted password is hashed using bcrypt.

The hashed password is then encrypted again with BACKEND_SECRET_KEY and stored in MongoDB.

Login Workflow:

Password is encrypted by the frontend and sent to the backend.

Backend decrypts and compares with the stored password.

On success, the backend issues a JWT token.