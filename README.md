# Vlog IT - Platforma de Vloguri a Departamentului de IT

**Vlog IT** este o aplicatie web full-stack dezvoltata pentru partajarea, descoperirea si aprecierea continutului video realizat in cadrul comunitatii IT. Proiectul imbina o interfata moderna si responsiva, construita fidel dupa design-ul din Figma, cu un backend REST API securizat si o baza de date persistenta in MongoDB.

---

## 1. Tehnologii Folosite

### Frontend
* **React (Vite)** – pentru construirea interfetei modulare pe baza de componente reutilizabile si a unei experiente fluide de tip Single Page Application (SPA).
* **React Router DOM** – pentru gestionarea navigarii intre paginile aplicatiei (`Home`, `Search / Feed`, `Profile`, `Login`, `Register`, `Forgot Password`).
* **Context API (`AuthContext` & `VlogContext`)** – pentru administrarea centralizata a starii utilizatorului autentificat, a token-ului JWT si a operatiunilor asupra vlogurilor.
* **Fetch API (`async/await`)** – pentru comunicarea asincrona cu serverul backend si gestionarea raspunsurilor HTTP.
* **CSS Custom** – stilizare personalizata pentru a respecta intocmai layout-ul, paleta de culori si componentele vizuale din Figma (inclusiv adaptare pentru mobil si carusel interactiv).

### Backend & Baza de Date
* **Node.js & Express.js** – pentru arhitectura serverului si expunerea rutelor RESTful organizate modular (`/api/auth` si `/api/vlogs`).
* **MongoDB & Mongoose** – baza de date NoSQL pentru stocarea persistenta a utilizatorilor, vlogurilor, aprecierilor si comentariilor, folosind scheme cu reguli de validare.
* **JSON Web Tokens (JWT)** – pentru autentificare stateless si protejarea rutelor private printr-un middleware dedicat (`authMiddleware`).
* **bcryptjs** – pentru criptarea (hashing-ul) parolelor inainte de salvarea in baza de date.
* **CORS & dotenv** – pentru comunicarea securizata intre frontend si backend si izolarea variabilelor de configurare (`PORT`, `MONGO_URI`, `JWT_SECRET`).

---

## 2. Detalii de Implementare si Arhitectura

Aplicatia urmeaza o arhitectura client-server separata in doua directoare principale (`frontend/` si `backend/`):

### A. Autentificare, Autorizare si Securitate (`/api/auth`)
* **Flux complet de cont:** Utilizatorii isi pot crea un cont nou (`/register`), se pot autentifica (`/login`), isi pot recupera accesul (`/forgot-password`) si isi pot actualiza numele de profil (`/profile`).
* **Protectie cu JWT:** La autentificare, serverul genereaza un token semnat (valabil 7 zile), pe care frontend-ul il pastreaza in `localStorage` si il ataseaza in header-ul `Authorization: Bearer <token>` la fiecare cerere protejata.
* **Middleware de verificare:** Orice actiune sensibila (publicare vlog, editare, stergere, like, comentariu) trece prin middleware-ul `protect`, care valideaza token-ul si identifica utilizatorul curent.

### B. Gestionarea Vlogurilor si Interactiuni (`/api/vlogs`)
* **Operatii CRUD complete:** Utilizatorii autentificati pot publica vloguri noi (titlu, descriere, thumbnail, tag-uri personalizate). Autorii isi pot edita sau sterge propriile postari direct din pagina de profil, backend-ul verificand dreptul de proprietate (`vlog.author === req.user._id`).
* **Cautare, Filtrare si Clasament:** Feed-ul principal ofera cautare dupa cuvinte cheie in titlu si descriere, filtrare multipla dupa tag-uri si o sectiune dedicata celor mai apreciate postari (*Most Liked*).
* **Interactiuni sociale si statistici:** Fiecare vlog dispune de un modal dedicat pentru redare si detalii, unde utilizatorii pot da like/unlike (un singur vot per cont), pot lasa comentarii asociate numelui lor si unde numarul de vizualizari se incrementeaza automat la deschidere.

### C. Structura Proiectului & Rulare Locala
```text
VlogIT/
├── backend/
│   ├── middleware/    # Verificare token JWT (authMiddleware.js)
│   ├── models/        # Scheme Mongoose (User.js, Vlog.js)
│   ├── routes/        # Rute API (authRoutes.js, vlogRoutes.js)
│   └── server.js      # Configurare Express si conectare MongoDB
└── frontend/
    └── src/
        ├── components/# Modale (CreateVlogModal, VlogModal) si Navbar
        ├── context/   # Stare globala si apeluri API (AuthContext, VlogContext)
        └── pages/     # Paginile aplicatiei (Home, Search, Profile, Auth)
```

* **Pornire Backend:** `cd backend` -> `npm install` -> configurare `.env` -> `npm run dev` (ruleaza pe `http://localhost:5000`)
* **Pornire Frontend:** `cd frontend` -> `npm install` -> `npm run dev` (ruleaza pe `http://localhost:5173`)

---

## 3. Ce am Invatat
* **Arhitectura Full-Stack end-to-end:** Am inteles cum comunica concret o aplicatie React cu un API Express si cum sunt modelate si interogate datele relationale (autor -> vloguri, utilizatori -> like-uri/comentarii) in MongoDB.
* **Securizarea aplicatiilor web:** Am invatat sa implementez criptarea parolelor cu `bcryptjs`, generarea si validarea token-urilor JWT si protejarea rutelor atat pe backend, cat si la nivel de interfata.
* **Separarea responsabilitatilor in React:** Folosirea Context API mi-a aratat cum pot izola logica de apelare a serverului si normalizarea datelor fata de componentele de UI, pastrand design-ul curat si usor de intretinut.

---

## 4. La ce m-am Blocat si Cum am Rezolvat
* **Trecerea de la date locale la apeluri asincrone (`async/await`):** Initial, formularele din paginile de autentificare si creare postari rulau sincron. Dupa conectarea la API, paginile faceau redirect inainte ca serverul sa raspunda. Am rezolvat acest lucru transformand handlerele in functii `async/await` si afisand mesajele de eroare primite din backend.
* **Sincronizarea formatului datelor intre MongoDB si Frontend:** MongoDB returneaza identificatorii sub forma `_id` si aprecierile ca un array de ID-uri (`likes: [...]`), in timp ce componentele de UI se asteptau la `id` si la un numar total de like-uri. Am introdus o functie de normalizare in `VlogContext` care adapteaza datele venite de la server la structura asteptata de interfata.

---

## 5. Experienta Probei
Aceasta proba a fost o provocare practica excelenta, care m-a scos din zona de confort si m-a obligat sa gandesc aplicatia ca un sistem complet, nu doar ca o interfata statica. Desi au existat momente de depanare intensa intre consola browserului si terminalul serverului, cel mai satisfacator moment a fost sa vad cum tot fluxul functioneaza cap-coada — de la inregistrarea unui cont nou si publicarea unui vlog, pana la persistenta like-urilor si a comentariilor dupa refresh.