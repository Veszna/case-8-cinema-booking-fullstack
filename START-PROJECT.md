[← Back to project overview](README.md)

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


### Swagger / API-dokumentation

Projektets API dokumenteras med OpenAPI 3.0.3.

- Dokumentationsfil: `backend/openapi.json`
- Swagger UI: http://localhost:3000/api-docs
- Visas via paketet `swagger-ui-express`.
- Dokumentationen omfattar CRUD-endpoints för Movies, Shows och Bookings.
- Ändringar i `openapi.json` kan kräva manuell omstart av backend-servern eftersom filen ligger utanför Nodemons bevakade `app`-mapp.



# När du stänger ner projektet
Du har tre delar att stänga:
1. Backend-servern (Nodemon).
2. Frontend-servern (Vite).
3. Docker-containrarna för MongoDB och Mongo Express.
Gör så här:

A. Stoppa backend och frontend

I respektive terminal:

- Tryck Ctrl + C.

B. Stoppa Docker

Öppna terminalen i backend och kör:
`docker compose down`

**Viktigt om databasen**

När du kör `docker compose down` stoppas och tas containrarna bort, men den namngivna Docker-volymen `mongo-data` finns kvar. Databasinnehållet bevaras därför till nästa gång projektet startas.

Använd inte `docker compose down -v`, eftersom det även tar bort databasvolymen.