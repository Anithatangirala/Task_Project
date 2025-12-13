# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation:**
- `name`: Required, minimum 2 characters
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
- `400 Bad Request`: User already exists or validation failed
- `500 Internal Server Error`: Server error

---

### Login User
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation:**
- `email`: Required, valid email format
- `password`: Required

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Responses:**
- `400 Bad Request`: Invalid credentials or validation failed
- `500 Internal Server Error`: Server error

---

## Profile Endpoints

### Get User Profile
**GET** `/profile`

Get current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
- `401 Unauthorized`: No token or invalid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

### Update User Profile
**PUT** `/profile`

Update current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "newpassword123"
}
```

**Note:** All fields are optional. Only include fields you want to update.

**Validation:**
- `name`: If provided, minimum 2 characters
- `email`: If provided, valid email format (must be unique)
- `password`: If provided, minimum 6 characters

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request`: Email already in use or validation failed
- `401 Unauthorized`: No token or invalid token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

## Task Endpoints

### Get All Tasks
**GET** `/tasks`

Get all tasks for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "user": "507f1f77bcf86cd799439011",
    "title": "Complete project",
    "description": "Finish the web app assignment",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

**Error Responses:**
- `401 Unauthorized`: No token or invalid token
- `500 Internal Server Error`: Server error

---

### Create Task
**POST** `/tasks`

Create a new task for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the web app assignment"
}
```

**Validation:**
- `title`: Required, maximum 200 characters
- `description`: Optional

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "user": "507f1f77bcf86cd799439011",
  "title": "Complete project",
  "description": "Finish the web app assignment",
  "completed": false,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request`: Validation failed
- `401 Unauthorized`: No token or invalid token
- `500 Internal Server Error`: Server error

---

### Update Task
**PUT** `/tasks/:id`

Update an existing task.

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `id`: Task ID

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

**Note:** All fields are optional. Only include fields you want to update.

**Validation:**
- `title`: If provided, maximum 200 characters

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "user": "507f1f77bcf86cd799439011",
  "title": "Updated title",
  "description": "Updated description",
  "completed": true,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**
- `400 Bad Request`: Validation failed
- `401 Unauthorized`: No token or invalid token
- `404 Not Found`: Task not found
- `500 Internal Server Error`: Server error

---

### Delete Task
**DELETE** `/tasks/:id`

Delete a task.

**Headers:**
```
Authorization: Bearer <token>
```

**URL Parameters:**
- `id`: Task ID

**Response (200 OK):**
```json
{
  "message": "Task deleted"
}
```

**Error Responses:**
- `401 Unauthorized`: No token or invalid token
- `404 Not Found`: Task not found
- `500 Internal Server Error`: Server error

---

## Error Response Format

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

## Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data or validation failed
- `401 Unauthorized`: Authentication required or token invalid
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

