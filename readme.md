Study Group Auto‑Matcher (Backend)

## Overview

The Study Group Auto‑Matcher is a full‑stack platform that intelligently connects students based on their coursework, availability, and learning styles using a weighted matching algorithm.

## Technology Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MySQL (via `mysql2/promise`)
- **Security**: `bcryptjs` for password hashing, `jsonwebtoken` (JWT) for authentication
- **Tools**: `dotenv` for env management, REST Client for testing

## Database Schema

The database `study_matcher` consists of:

- `users`: Student profiles with credentials and learning preferences.
- `courses`: Academic course catalogue.
- `availability`: Weekly student schedules (day/time slots).
- `enrollments`: Mapping between students and their courses.
- `groups`: Study group metadata.
- `group_members`: Membership tracking for groups.

## Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=study_matcher
JWT_SECRET=your_jwt_secret
```

## API Documentation

### Authentication

#### 1. Register a New User

`POST /api/users/register`

- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "johndoe@example.com",
    "password": "SecurePassword123",
    "level": "junior",
    "study_preference": "discussion",
    "pace": "fast"
  }
  ```
- **Sample Response (201 Created)**:
  ```json
  {
    "message": "User registered successfully",
    "data": { "id": 1, "name": "John Doe", "email": "johndoe@example.com" },
    "token": "eyJhbGci..."
  }
  ```

#### 2. Login User

`POST /api/users/login`

- **Request Body**:
  ```json
  {
    "email": "johndoe@example.com",
    "password": "SecurePassword123"
  }
  ```
- **Sample Response (200 OK)**:
  ```json
  {
    "message": "Login successful",
    "data": { "id": 1, "name": "John Doe", "email": "johndoe@example.com" },
    "token": "eyJhbGci..."
  }
  ```

---

### User Profile (Protected)

#### 3. Add Course to Profile

`POST /api/users/addcourse`

- **Request Body**:
  ```json
  { "course_code": "CS101" }
  ```
- **Sample Response (200 OK)**:
  ```json
  { "message": "Course added successfully" }
  ```

#### 4. Edit Availability Schedule

`POST /api/users/editschedule`

- **Request Body**:
  ```json
  {
    "schedule": [
      { "day_of_week": 1, "start_time": "10:00:00", "end_time": "12:00:00" },
      { "day_of_week": 3, "start_time": "14:00:00", "end_time": "16:00:00" }
    ]
  }
  ```
- **Sample Response (200 OK)**:
  ```json
  { "message": "Schedule updated successfully" }
  ```

---

### Student Management & Filtering (Protected)

#### 5. Get All Registered Students

`GET /api/users/getallstudents`

- **Sample Response (200 OK)**:
  ```json
  [
    { "id": 1, "uName": "John Doe", "email": "johndoe@...", "uLevel": "junior", "study_preference": "discussion", "pace": "fast" }
  ]
  ```

#### 6. Filter Students by Course Code

`POST /api/users/filter`

- **Request Body**:
  ```json
  { "course_code": "CS101" }
  ```
- **Sample Response (200 OK)**:
  ```json
  [
    { "id": 1, "uName": "John Doe", "email": "johndoe@...", "uLevel": "junior", "study_preference": "discussion", "pace": "fast" }
  ]
  ```

#### 7. Filter Students by Academic Level

`POST /api/users/filterlevel`

- **Request Body**:
  ```json
  { "level": "junior" }
  ```
- **Sample Response (200 OK)**:
  ```json
  [
    { "id": 1, "uName": "John Doe", "email": "johndoe@...", "uLevel": "junior", "study_preference": "discussion", "pace": "fast" }
  ]
  ```

---

### Auto-Matching (Protected)

#### 8. GET Recommended Matches

`GET /api/matches/:courseCode`

- **Logic**: Weighted compatibility (Time Overlap 50%, Preference 30%, Pace 20%).
- **Sample Response (200 OK)**:
  ```json
  [
    {
      "id": 2,
      "name": "Jane Smith",
      "score": 0.85,
      "overlap": "Mon 10:00-12:00"
    }
  ]
  ```

---

### Group Management (Protected)

#### 9. Create a Study Group

`POST /api/users/creategroup`

- **Request Body**:
  ```json
  {
    "group_name": "CS101 Study Squad",
    "group_description": "Preparing for midterms.",
    "course_id": 1,
    "max_members": 5
  }
  ```
- **Sample Response (201 Created)**:
  ```json
  {
    "message": "Group created successfully",
    "data": { "id": 1, "group_name": "CS101 Study Squad", "course_id": 1, "created_by": 1 }
  }
  ```

#### 10. Join a Study Group

`POST /api/users/joingroup`

- **Request Body**:
  ```json
  { "group_id": 1 }
  ```
- **Sample Response (200 OK)**:
  ```json
  { "message": "Joined group successfully" }
  ```

#### 11. Get Group Members

`GET /api/users/groups/:groupId/members`

- **Sample Response (200 OK)**:
  ```json
  [
    { "id": 1, "uName": "John Doe", "email": "johndoe@...", "uLevel": "junior" }
  ]
  ```

## How to Run

1. **Install Dependencies**: `cd backend && npm install`
2. **Database Setup**: Execute `schema.sql` in MySQL.
3. **Start Development Server**: `npm run dev`
4. **Reset Database**: `npm run clearDB`
