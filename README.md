# Task Management Web Application

A full-stack web application built with React.js and Node.js/Express, featuring user authentication, task management, and a modern responsive UI.

## 🚀 Features

### Frontend
- ✅ React.js with Vite
- ✅ Responsive design with modern CSS
- ✅ Forms with client-side validation
- ✅ Protected routes (login required for dashboard)
- ✅ User authentication (register/login/logout)
- ✅ Task CRUD operations
- ✅ Search and filter functionality
- ✅ Profile management with update capability

### Backend
- ✅ Node.js/Express REST API
- ✅ MongoDB database connection
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Server-side validation
- ✅ Protected API routes
- ✅ Error handling and validation

### Security
- ✅ Password hashing (bcrypt)
- ✅ JWT authentication middleware
- ✅ Input validation (client & server)
- ✅ CORS configuration
- ✅ Secure token storage

## 📋 Assignment Requirements Checklist

### Core Features ✅

#### Frontend
- [x] Built with React.js
- [x] Responsive design (custom CSS with mobile support)
- [x] Forms with validation (client + server side)
- [x] Protected routes (login required for dashboard)

#### Backend
- [x] Lightweight backend using Node.js/Express
- [x] APIs for user signup/login (JWT-based authentication)
- [x] Profile fetching/updating endpoints
- [x] CRUD operations on tasks entity
- [x] Connected to MongoDB database

#### Dashboard Features
- [x] Display user profile (fetched from backend)
- [x] CRUD operations on tasks
- [x] Search and filter UI
- [x] Logout flow

#### Security & Scalability
- [x] Password hashing (bcrypt)
- [x] JWT authentication middleware
- [x] Error handling & validation
- [x] Code structured for easy scaling

### Deliverables ✅

- [x] Frontend (React.js) + Backend (Node.js/Express) in GitHub repo
- [x] Functional authentication (register/login/logout with JWT)
- [x] Dashboard with CRUD-enabled entity (Tasks)
- [x] Postman collection (`Postman_Collection.json`)
- [x] API documentation (`API_DOCUMENTATION.md`)
- [x] Scaling notes (`SCALING_NOTES.md`)

## 🛠️ Tech Stack

### Frontend
- React 18.3.1
- React Router DOM 6.27.0
- Axios 1.7.7
- Vite 5.4.8

### Backend
- Node.js
- Express 5.2.1
- MongoDB (Mongoose 9.0.1)
- JWT (jsonwebtoken 9.0.3)
- Bcrypt 6.0.0
- CORS 2.8.5

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the Backend directory:
```env
MONGO_URI=mongodb://localhost:27017/taskapp
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskapp

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create a `.env` file in the Frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📚 API Documentation

See `API_DOCUMENTATION.md` for complete API documentation.

### Quick API Reference

**Authentication:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

**Profile:**
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

**Tasks:**
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🧪 Testing with Postman

1. Import `Postman_Collection.json` into Postman
2. Set the `baseUrl` variable to `http://localhost:5000/api`
3. Start with the "Register" or "Login" request to get an auth token
4. The token will be automatically saved to the `authToken` variable
5. Use other endpoints - they will automatically include the token

## 📖 Project Structure

```
DATA_SCIENCE_PROJECT/
├── Backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── profileController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── profileRoutes.js
│   ├── server.js
│   └── package.json
├── Frontend/
│   ├── Pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── Profile.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.html
│   ├── index.css
│   └── package.json
├── API_DOCUMENTATION.md
├── Postman_Collection.json
├── SCALING_NOTES.md
└── README.md
```

## 🔒 Security Features

- Passwords are hashed using bcrypt (salt rounds: 10)
- JWT tokens for stateless authentication
- Protected routes with authentication middleware
- Input validation on both client and server
- CORS enabled for cross-origin requests
- Secure token storage in localStorage

## 🚀 Deployment Notes

See `SCALING_NOTES.md` for comprehensive scaling and deployment strategies.

### Quick Deployment Checklist

1. Set up production environment variables
2. Use MongoDB Atlas for database
3. Deploy backend to cloud service (AWS, Heroku, etc.)
4. Deploy frontend to static hosting (Vercel, Netlify, etc.)
5. Configure CORS for production domain
6. Enable HTTPS
7. Set up monitoring and logging

## 📝 Notes

### Code Quality
- Clean, modular code structure
- Separation of concerns (MVC pattern)
- Reusable components and utilities
- Comprehensive error handling

### Scalability
- Stateless authentication (JWT) enables horizontal scaling
- Database indexes for performance
- RESTful API design
- Ready for caching layer (Redis)
- Prepared for pagination implementation

## 👤 Author

Built as part of a web development assignment demonstrating full-stack capabilities.

## 📄 License

This project is for educational/demonstration purposes.

---

**Status**: ✅ All assignment requirements completed and ready for submission.

