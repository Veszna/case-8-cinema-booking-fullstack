# Starta projektet

Det är tre delar som ska startas:

    1. MongoDB – databasen, som körs i Docker.
    2. Backend – Express-servern, som körs med Node.js.
    3. Frontend – React-appen, som körs med Vite.

## Start-rutin – Cinema Booking Fullstack
### Steg 1. Öppna projektet
Öppna VS Code
Välj hela projektmappen `cinema-booking-fullstack` – inte bara `backend `eller `frontend`.

### Steg 2. Starta Docker
Öppna Docker Desktop
Vänta tills Docker är igång.
Öppna sedan en terminal i VS Code och skriv:
`cd backend`
`docker compose up mongo mongo-express`

Terminal 1
Låt terminalen vara öppen! Den visar loggar från MongoDB och Mongo Express.
Mongo Express kan nås på http://localhost:8081 om man vill titta på databasen.

### Steg 3. Starta backend
Öppna en ny terminal i VS Code. Låt den första vara kvar.
Skriv:
`cd backend/app`
`npm run dev`

Terminal 2
Man ska få:
✓ Ansluten till MongoDB
Servern körs på porten 3000

Nu är API-servern igång.

### Steg 4. Starta frontend
Öppna en tredje terminal.
Skriv:
`cd frontend`
`npm run dev`

Terminal 3
Vite visar en adress, vanligtvis:
http://localhost:5173/

Öppna adressen i webbläsaren. Nu ska biografens frontend visas.