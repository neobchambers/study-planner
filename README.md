# Study Planner

## 1. Project Description

**Study Planner** is a web application that helps students organize their academic tasks, manage deadlines, set priorities, and track their study progress.

The application provides a REST API built with Node.js and Express 5, and a frontend built with HTML, CSS, and JavaScript.

### Team Members

- **[Nazym]** – Model, Controller, ID validation middleware, and testing.
- **[Yerkezhan]** – Express application setup, routing, logging middleware, and error handling.

---

## 2. Installation and Running

### Prerequisites

Make sure you have installed:

- Node.js version 22 or later.
- npm (included with Node.js).
- Git (optional).

Check your installed versions:

```bash
node -v
npm -v
```

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the server directory:

```bash
cd study-planner/server
```

Install dependencies:

```bash
npm ci
```

### Run the Development Server

```bash
npm run dev
```

The server will start at:

```text
http://localhost:3000
```

Open the application in your browser:

```text
http://localhost:3000
```

**Note:** The application uses an in-memory JavaScript array for data storage. Tasks are reset when the server restarts.

---

## 3. API Endpoints

Base URL:

```text
http://localhost:3000/api/tasks
```

| Method | Path | Request Body | Success Code | Error Codes |
|---|---|---|---|---|
| GET | `/api/tasks` | None | 200 | 400 |
| GET | `/api/tasks/:id` | None | 200 | 400, 404 |
| POST | `/api/tasks` | Task JSON | 201 | 400 |
| PUT | `/api/tasks/:id` | Task JSON | 200 | 400, 404 |
| DELETE | `/api/tasks/:id` | None | 204 | 400, 404 |

### Task JSON Example

```json
{
  "title": "Study Express",
  "subject": "Web Development",
  "description": "Prepare for the test",
  "dueDate": "2026-12-30",
  "priority": "High",
  "status": "Pending"
}
```

### Available Query Parameters

The GET `/api/tasks` endpoint supports filtering:

| Parameter | Description | Example |
|---|---|---|
| `search` | Search by task title or subject | `?search=English` |
| `status` | Filter by task status | `?status=Pending` |
| `priority` | Filter by priority | `?priority=High` |

Available priorities: `Low`, `Medium`, `High`.

Available statuses: `Pending`, `In Progress`, `Completed`.

---

## 4. Project Structure

```text
study-planner/
│
├── client/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── server/
    ├── src/
    │   ├── app.js
    │   ├── server.js
    │   │
    │   ├── models/
    │   │   └── tasks.model.js
    │   │
    │   ├── controllers/
    │   │   └── tasks.controller.js
    │   │
    │   ├── routes/
    │   │   └── tasks.routes.js
    │   │
    │   └── middleware/
    │       ├── logger.js
    │       ├── validateId.js
    │       └── errorHandler.js
    │
    ├── package.json
    ├── package-lock.json
    └── README.md
```

### Folder and File Descriptions

| Folder / File | Description |
|---|---|
| `client/` | Contains frontend files. |
| `index.html` | Defines the application structure. |
| `style.css` | Contains application styles and responsive design. |
| `script.js` | Handles frontend logic and API requests using fetch. |
| `server/src/` | Contains backend source code. |
| `models/` | Manages task data and CRUD operations. |
| `controllers/` | Handles requests, validation, and responses. |
| `routes/` | Defines API endpoints using Express Router. |
| `middleware/` | Contains request logging, ID validation, and error handling. |
| `app.js` | Configures Express, middleware, static files, and routes. |
| `server.js` | Starts the HTTP server. |

---

## 5. Example API Request and Response

### Create a New Task

**Request:**

```bash
curl -X POST http://localhost:3000/api/tasks \
-H "Content-Type: application/json" \
-d '{
  "title": "Study Express",
  "subject": "Web Development",
  "description": "Prepare for the test",
  "dueDate": "2026-12-30",
  "priority": "High",
  "status": "Pending"
}'
```

**Expected Response:**

HTTP Status: `201 Created`

```json
{
  "message": "Task created successfully",
  "task": {
    "id": 4,
    "title": "Study Express",
    "subject": "Web Development",
    "description": "Prepare for the test",
    "dueDate": "2026-12-30",
    "priority": "High",
    "status": "Pending"
  }
}
```

---

## 6. Technologies Used

- Node.js
- Express 5
- JavaScript (ES Modules)
- HTML5
- CSS3
- Fetch API
- REST API

---

## 7. Main Features

- Create new study tasks.
- View all tasks and individual tasks.
- Update existing tasks.
- Delete tasks.
- Search tasks by title or subject.
- Filter tasks by status and priority.
- Track total, pending, in-progress, and completed tasks.
- Validate task IDs and input data.
- Log incoming HTTP requests.
- Handle errors and invalid routes.

---

**Study Planner – Stay organized, stay focused, and achieve your academic goals!**