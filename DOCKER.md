# Docker - virtualisering av applikation Node.js / MongoDB

Ett projekt med Docker innebär att utvecklingsmiljön virtualiseras. Dator som du använder för att utveckla applikationen ska ha Docker Desktop installerat och aktiverat.

https://www.docker.com/products/docker-desktop/


Projektets mappstruktur

```md
fullstack
├── backend
│   ├── app
│   │   ├── Dockerfile
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   └── dbStatusController.js
│   │   ├── models
│   │   ├── node_modules
│   │   ├── package.json
│   │   ├── routes
│   │   │   └── dbRouter.js
│   │   └── server.js
│   ├── docker-compose.yml
│   └── .env.example
└── frontend
```

---

## Så gör du för att komma igång

### Steg 1-5: backend databas

1. Klona ner repo
2. Skapa en kopia av filen `.env.example` i mappen `./backend` och namnge den `.env`
3. Redigera filen `.env` och ändra lösenord (i exemplet används samma användarnamn och lösenord för MongoDB och MongoExpress)


```sh
# --- Applikation (Node.js/Express) ---
NODE_ENV=development
APP_PORT=3000

# --- MongoDB ---
MONGO_PORT=27017
MONGO_INITDB_ROOT_USERNAME=admin
MONGO_INITDB_ROOT_PASSWORD=changeme
MONGO_DATABASE=appdb

# --- Mongo Express (webb-UI för MongoDB, se README) ---
MONGO_EXPRESS_PORT=8081
MONGO_EXPRESS_USERNAME=admin
MONGO_EXPRESS_PASSWORD=changeme
```

4. Öppna en terminal ocn navigera till mappen `./backend`

5. Starta upp Docker-tjänsterna `mongo` och `mongo-express` (databas + webb-UI):

```sh
docker compose up mongo mongo-express
```

*exempel på output i terminalen...*

```sh
✔ Network backend_default
✔ Container backend-mongo
✔ Container backend-mongo-express
Attaching to backend-mongo, backend-mongo-express
Container backend-mongo Waiting

...

backend-mongo-express  | Mongo Express server listening at http://0.0.0.0:8081
backend-mongo-express  | Server is open to allow connections from anyone (0.0.0.0)
```

---

#### MongoDB och Mongo Express

Databasen i applikationen finns nu tillgänglig i Docker. 


Använd MongoExpress för att se innehållet i databasen via webbläsare. Ange url:

*http://localhost:8081/*


Logga in med de uppgifter som angetts i `.env`

```sh
MONGO_EXPRESS_USERNAME=...
MONGO_EXPRESS_PASSWORD=...
```

![Mongo Express](_doc/mongo-express-1.png)

Navigera till den databas som projektet använder för collections (förvalt *appdb*). 


### Steg 6-8: backend server

6. Öppna en **ny terminal** och installera Node.js moduler lokalt (utanför Docker):

```sh
cd ./backend/app
npm install
```

7. Starta servern genom att ange kommando:

```sh
cd ./backend/app
npm run dev
```

*exempel på output i terminalen...*

```sh
> backend-app@1.0.0 dev
> nodemon server.js

Servern körs på porten 3000
✓ Ansluten till MongoDB
```

8. Du kan nu utveckla backend funktionalitet - exemplevis API logik. När du redigerar och sparar filer i backend-mappen startar servern om automatiskt.

### Steg 9: frontend applikation

9. Du kan nu också utveckla en frontend applikation i mappen *./frontend* 


---
---


## Alternativ: Kör hela stacken i Docker

Det går även att virtualisera backend-servern tillsammans med `mongo` och `mongo-express`. Detta alternativ passar bra om du till exempel utvecklar en **frontend-app** *och bara behöver en körande backend-API i bakgrunden*.

Det här förutsätter att du tidigare har följt steg 1-3 ovan.


A. Öppna en terminal ocn navigera till mappen `./backend`

B. Starta upp samtliga Docker-tjänster:


```sh
cd ./backend
docker compose up
```


*exempel på output i terminalen...*

```sh
✔ Network backend_default
✔ Container backend-mongo    
✔ Container backend-mongo-express 
✔ Container backend-app
Attaching to backend-app, backend-mongo, backend-mongo-express

...

backend-app            | 
backend-app            | > backend-app@1.0.0 start
backend-app            | > node server.js
backend-app            | 
backend-app            | Servern körs på porten 3000
```

Servern startar med kommandot `npm start` - inställning i `./backend/app/Dockerfile`:

```Dockerfile
CMD ["npm", "start"]
```

#### Observera 

- Med detta alternativ installeras `node_modules` endast inuti containern (via en anonym Docker-volym) och syns därför **inte** i VS Code Explorer på din lokala dator. 
- `nodemon`/`npm run dev` fungerar inte heller lokalt i detta läge eftersom paketen saknas på host-filsystemet.


Du kan nu utveckla en frontend applikation

---

## Tips

- Utvecklar du applikationen parallellt med att koda backend och frontend följ steg 1-9 ovan
- Utvecklar du **frontend** och behöver bara ett färdigt och fungerande API välj det senare alternativet ovan

---
