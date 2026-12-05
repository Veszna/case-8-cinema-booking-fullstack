[← Back to project overview](README.md)

# Start the Project

The project consists of three parts that need to be running:

    1. MongoDB – the database, running in Docker.
    2. Backend – the Express server, running with Node.js.
    3. Frontend – the React application, running with Vite.

### Step 1. Open the project
Open VS Code.
Select the entire project folder `cinema-booking-fullstack` – not just `backend ` or `frontend`.

### Step 2. Start Docker
1. Open Docker Desktop.
2. Wait until Docker is running.
3. Open a terminal in VS Code and run:
`cd backend`
`docker compose up mongo mongo-express`

Terminal 1
Keep this terminal open. It displays the logs from MongoDB and Mongo Express.
Mongo Express is available at:
http://localhost:8081
You can use it to inspect the database.

### Step 3. Initialize the database (first-time setup)
When starting with a fresh database, you need to create the initial users, movies and showtimes.

Make sure MongoDB is running and your .env file is configured before continuing.

Terminal 2
Open a new terminal and run:
`cd backend/app`
`npm run seed`

This runs the seed scripts in the following order:
- adminSeed.js – creates the initial admin account.
- cashierSeed.js – creates the initial cashier account.
- movieSeed.js – adds or updates movies.
- showSeed.js – creates showtimes and links them to the corresponding movies.

The seed command only needs to be run when initializing a fresh database. The scripts check for existing data to avoid creating duplicate users, movies or showtimes.

### Step 4. Start the backend
Use the same Terminal 2 again.

Start the backend:
`npm run dev`

You should see messages confirming that:
- ✓ MongoDB is connected.
- The server is running on port 3000.

The API server is now running.

### Step 5. Start the frontend
Open a third terminal.

Terminal 3
Run:
`cd frontend`
`npm run dev`

Vite will display a local address, usually:
http://localhost:5173/

Open this address in your browser to view the cinema booking application.

### Swagger / API Documentation

The API is documented using OpenAPI 3.0.3.

- Documentation file: `backend/openapi.json`
- Swagger UI: http://localhost:3000/api-docs
- Displayed using the `swagger-ui-express`package.
- The documentation covers CRUD endpoints for Movies, Shows and Bookings.

Changes to `openapi.json` may require a manual restart of the backend server because the file is located outside Nodemon's watched `app`folder.

# Shutting Down the Project
There are three parts to stop:
1. Backend server (Nodemon).
2. Frontend server (Vite).
3. Docker containers for MongoDB and Mongo Express.

A. Stop the backend and frontend

In their respective terminals, press:

Ctrl + C.

B. Stop Docker

Open a terminal in the backend folder and run:
`docker compose down`

**Important – Database persistence**

Running  `docker compose down` stops and removes the containers, but the named Docker volume `mongo-data` remains. The database contents are therefore preserved until the next time the project is started.

The database contents are therefore preserved until the next time the project is started.

Do not use `docker compose down -v`if you want to keep your database contents, as this command also removes the database volume.