# The Cinema

The Cinema is a small cinema booking application built with React, Vite and Tailwind CSS.

The project is based on a course assignment where the user should be able to browse movies, view available showtimes and book available seats.

## Features

- Browse movies fetched from an API
- View detailed information about a selected movie
- View available showtimes
- Select a showtime to reveal the booking form
- Choose available seats from an interactive seat map
- See booked seats as unavailable
- Enter an e-mail address when making a booking
- Calculate the total price based on the selected seats
- Receive a booking confirmation in a modal
- See which seats were booked in the confirmation
- Navigate back to the movie list from an error state
- Responsive layout for desktop, tablet and mobile

## Technologies

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- REST API

## API

The application uses a Cinema API providing information about:

- Movies
- Shows
- Bookings

Movie and show data are fetched with useEffect, and bookings are sent to the API with a POST request.

## Design

The visual design is inspired by a small, intimate cinema rather than a large modern cinema chain.

The colour palette uses a dark background together with muted wine-red tones and warm amber details. The wine-red movie cards are intended to give a subtle association with cinema seats, which is also reflected in the seat selection interface.

Limelight is used for the cinema name and main cinema identity, while Playfair Display is used for headings. This creates a distinction between the cinema's visual identity and the more traditional typography used for the content.

The site also has a subtle responsive starry background. On larger screens, stars are placed mainly around the sides of the content, while smaller screens use a separate row of blinking stars above the content.

## Learning process

This is my first React and Tailwind project and also the first project in which I have deliberately used AI as part of my learning process.

During the education, we had a dedicated AI day which helped me understand that AI can be used as a learning and development tool. Before that, I had very little experience of using AI deliberately in this way. My brother had previously tried to convince me to use ChatGPT, but at the time I largely ignored the suggestion. Through searching the web, I had of course already encountered AI-generated answers without thinking very much about them as a separate technology.

For this project, I decided to try a different approach. I used ChatGPT as a kind of digital tutor or guide throughout the development process.

I worked through the project step by step. I asked for explanations when I did not understand something, tried small changes, tested the result in the browser and then made my own decisions about the design and implementation.

This way of working has been particularly useful when learning React and Tailwind. It has helped me understand concepts such as components, props, state, useEffect, API requests, mapping data, routing, responsive design and Tailwind classes while working on an actuel project.

The AI support has therefore been part of the learning process, while the implementation has still involved testing, adjusting, troubleshooting and making my own design decisions.

It has been an experiment in finding a way of using a new tool that supports my learning rather than replacing it.

## Project status

The main functionality of the application is implemented. The remaining work consists of refinement, testing and documenting the project.