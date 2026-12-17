
# Cinema Booking Fullstack

A fullstack cinema booking application developed as part of a web development course.

The application allows visitors to browse movies, view upcoming screenings and book cinema seats. It also includes a staff administration area for managing movies, screenings, bookings and staff accounts.

The project consists of a React frontend and a Node.js/Express backend, with MongoDB used for data storage.

## Features

### Public Website
- Browse movies and filter by genre.
- Search for movies.
- View movie details and upcoming screenings.
- Select seats and book cinema tickets.
- Receive a booking confirmation.

### Staff Administration
- Secure login with role-based access (admin and cashier).
- Dashboard with an overview of movies, screenings and bookings.
- Manage movies and add screenings.
- View, update and cancel bookings.
- Create and manage staff accounts (admin only).

### Backend API
- Full CRUD functionality for Movies, Shows and Bookings.
- Prevent double booking of seats.
- Store application data in MongoDB.
- Password hashing with bcrypt and JWT-based authentication.
- API documentation using Swagger / OpenAPI.

## Technologies

### Frontend
- React
- React Router DOM
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

### Development Tools
- Docker and Docker Compose
- Swagger / OpenAPI
- Nodemon
- ESLint

## Project Structure

```text
cinema-booking-fullstack/
├── backend/
│   ├── app/
│   │   ├── config/          # Database and environment configuration
│   │   ├── controllers/     # Application logic
│   │   ├── data/            # JSON data used for seeding
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   ├── script/          # Database seed scripts
│   │   └── server.js
│   ├── docker-compose.yml
│   ├── .env.example
│   └── openapi.json         # API documentation
│
├── frontend/
│   ├── public/              # Static assets and images
│   └── src/
│       ├── components/      # Reusable React components
│       ├── context/         # Authentication context
│       ├── pages/           # Public and staff pages
│       ├── App.jsx
│       └── main.jsx
│
├── .nvmrc
├── START-PROJECT.md
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (version 20 or later)
- Docker and Docker Compose
- npm

### Setup

1. Clone the repository.
2. Create a `.env` file in the `backend` directory, using `.env.example` as a template.
3. Add your own database, authentication and staff account credentials to the `.env` file.
4. Install dependencies in both the `frontend` and `backend/app` directories.

For detailed instructions on configuring, starting and stopping the application, see:

[Start the project](START-PROJECT.md)

## API Documentation

The backend API is documented using Swagger / OpenAPI.

Once the backend server is running, the interactive API documentation is available at:

[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

The OpenAPI specification is stored in `backend/openapi.json`.

The documentation covers the API endpoints for Movies, Shows, Bookings and User authentication.

## Authentication and User Roles

The staff administration area uses JWT-based authentication. Passwords are securely hashed using bcrypt.

The application has two staff roles:

- **Admin** – Full access to staff management and administrative operations, including managing movies and screenings.
- **Cashier** – Access to view, update and cancel bookings.

Public visitors can browse movies and screenings and create bookings without logging in.

Protected API endpoints require a valid JWT. Access is controlled according to the user's role.

## Future Improvements

Potential future enhancements include:

- Adding search functionality to the staff dashboard.
- Improving authentication by using HttpOnly cookies for token storage.
- Implementing MongoDB transactions to ensure data consistency during the booking process.
- Further improving the user interface and overall user experience.

## Design

The visual design is inspired by a small, intimate cinema rather than a large modern cinema chain.

The colour palette combines a dark background with muted wine-red tones and warm yellow accents. The movie cards use wine-red shades that create a subtle association with cinema seats.

Limelight is used for the cinema name and visual identity, complemented by traditional serif typography for headings and content.

The filmstrip-inspired logo and related design details help create a consistent visual identity throughout the application. A subtle responsive starry background adds atmosphere without distracting from the content.

## Screenshots

### Movie Overview
![Movie overview](screenshots/homepage.png)

### Movie Details
![Movie details](screenshots/movie-details.png)

### Seat Selection
![Seat selection](screenshots/seat-selection.png)

### Staff Dashboard
![Staff dashboard](screenshots/staff-dashboard.png)

## Learning Process

This project has been an important part of my learning journey in web development. It is my first fullstack application, as well as my first React and Tailwind project. It is also the first project in which I deliberately used AI as part of my learning process.

During the education, we had a dedicated AI day which helped me understand that AI could be used as a learning and development tool. Before that, I had very little experience of using AI deliberately in this way. My brother had previously tried to convince me to use ChatGPT, but at the time I largely ignored the suggestion. Through searching the web, I had of course already encountered AI-generated answers without thinking very much about them as a separate technology.

For this project, I decided to try a different approach. I used ChatGPT as a kind of digital tutor or guide throughout the development process.

I approached the work step by step. I asked for explanations, worked through smaller changes, tested the results and discussed problems along the way. This allowed me to gradually build an understanding of concepts and technologies that were initially unfamiliar.

The project gave me the opportunity to explore both frontend and backend development, including React, Tailwind CSS, state management, routing, REST APIs, Node.js, Express, MongoDB, authentication and backend architecture.

AI provided guidance, explanations and troubleshooting support, while I remained actively involved in implementing, testing and adjusting the application, making design decisions and evaluating different solutions.

For me, this project has also been an opportunity to explore how AI can support learning and problem-solving without replacing the learning process itself.
