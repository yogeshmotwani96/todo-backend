# Todo Backend API

A RESTful API built with Express.js, TypeScript, Prisma, and MySQL for managing todo tasks.

## Features

- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Properties**: Each task has id, title, color, completion status, and timestamps
- **Color Support**: 8 predefined colors (red, orange, yellow, green, blue, purple, pink, gray)
- **Input Validation**: Server-side validation for required fields
- **Error Handling**: Comprehensive error handling with appropriate HTTP status codes

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MySQL
- **ORM**: Prisma
- **CORS**: Enabled for frontend integration

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/health` | Health check |

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MySQL database
- npm or yarn

### Installation

1. **Clone and navigate to the backend directory**:
   ```bash
   cd todo-backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your database credentials:
   ```env
   DATABASE_URL="mysql://username:password@localhost:3306/todo_db"
   PORT=3001
   ```

4. **Database Setup**:
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Create and run migrations
   npx prisma migrate dev --name init
   
   # Optional: View database in Prisma Studio
   npx prisma studio
   ```

### Running the Application

**Development Mode**:
```bash
npm run dev
```

**Production Mode**:
```bash
npm run build
npm start
```

The API will be available at `http://localhost:3001`

## Database Schema

```prisma
model Task {
  id        Int      @id @default(autoincrement())
  title     String
  color     String   @default("blue")
  completed Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("tasks")
}
```

## Example API Usage

**Create a task**:
```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn TypeScript", "color": "blue"}'
```

**Get all tasks**:
```bash
curl http://localhost:3001/tasks
```

**Update a task**:
```bash
curl -X PUT http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a task**:
```bash
curl -X DELETE http://localhost:3001/tasks/1
```

## Project Structure

```
todo-backend/
├── src/
│   └── index.ts          # Main application file
├── prisma/
│   └── schema.prisma     # Database schema
├── .env.example          # Environment variables template
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npx prisma studio` - Open database GUI
- `npx prisma migrate dev` - Run database migrations
