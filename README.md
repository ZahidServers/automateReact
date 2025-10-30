# My Project

```markdown
# 🚀 AutoMate — Modern Full Stack Starter  
### by **Mohammed Zahid Wadiwale**

AutoMate is a modern, production-ready full-stack starter kit designed for primetrade.ai frondend developer job assigment with a clean, extensible foundation for web apps.  
It combines **Next.js**, **TypeScript**, **TailwindCSS**, **Bootstrap**, **AOS animations**, **Three.js particle effects**, **Anime.js transitions**, and a secure **Express.js + MongoDB + JWT** backend.  

It includes authentication, CRUD features, analytics charts, and a responsive dashboard UI with glassmorphism and motion effects.

---

## 🧠 Overview

| Layer | Stack | Description |
|-------|--------|--------------|
| **Frontend** | Next.js (React + TypeScript) | Modern app router with dynamic routing & optimized rendering |
| **Styling** | TailwindCSS + Bootstrap 5 | Hybrid styling — Tailwind for speed, Bootstrap for layout utilities |
| **Animations** | AOS (Animate On Scroll) + Anime.js | Beautiful scroll & motion effects |
| **3D Effects** | Three.js Particles | Background particle systems for visual depth |
| **State & Auth** | React Context API | User context management and protected routes |
| **Backend** | Express.js + Node.js | RESTful APIs for authentication and CRUD |
| **Database** | MongoDB (Mongoose ORM) | Flexible schema-based data storage |
| **Auth Security** | JWT + bcrypt | Password hashing and token authentication |
| **Charts** | Chart.js + react-chartjs-2 | Line, Ring, and Multi-shape graphs for analytics |

---

## ⚙️ Features

✅ **Authentication System**
- Register, login, and logout with JWT tokens  
- Protected routes and context-based access  
- Persistent sessions  

✅ **Dashboard & Analytics**
- Notes CRUD interface  
- Graphs for daily activity, trends, and categories  
- Dynamic data visualization using Chart.js  

✅ **Beautiful UI**
- **Glassmorphism** cards with blur and transparency  
- Smooth **AOS** scroll effects  
- Subtle **Anime.js** transitions  
- Interactive **Three.js** particle background  

✅ **Responsive Design**
- Fully responsive and mobile-friendly layout  
- Combination of Tailwind utilities and Bootstrap grid  

✅ **API Ready**
- Clean REST endpoints with token-based access  
- Works out-of-the-box with Postman (collection included)

---

## 📁 Folder Structure

```

AutoMate/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── notes.js
│   ├── models/
│   │   └── Note.js
│   └── middleware/
│       └── auth.js
│
├── frontend/
│   ├── pages/
│   │   ├── index.tsx
│   │   ├── dashboard.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── src/
│   │   ├── context/AuthContext.tsx
│   │   ├── services/api.ts
│   │   └── components/
│   │       ├── Particles.tsx
│   │       └── ProtectedRoute.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── public/
│   └── tailwind.config.js
│
└── postman_collection.json

````

---

## ⚡️ Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ZahidServers/automateReact.git
cd automateReact
````

### 2️⃣ Install dependencies

#### 🗄️ Importing Sample MongoDB Data

This project includes sample data for the database **`frontend_intern`**, exported using **MongoDB Compass**.
You can import these collections to quickly test the backend and dashboard features.

##### 📦 Collections Included

* `users.json` — sample user records (with hashed passwords)
* `notes.json` — example CRUD data for dashboard analytics

##### 🧩 How to Import into MongoDB

###### **Option 1 — Using MongoDB Compass (Easiest)**

1. Open **MongoDB Compass** and connect to your local or Atlas database.

   * Example:

     ```
     mongodb://localhost:27017
     ```

     or

     ```
     mongodb+srv://<username>:<password>@cluster.mongodb.net
     ```
2. Create (or open) a database named **`frontend_intern`**.
3. Click **“Add Data → Import JSON or CSV file”**.
4. Choose the appropriate exported file (e.g. `users.json` or `notes.json`).
5. Compass will automatically create the collection and import all records.
6. Repeat for both files.

> ✅ After importing, your database should look like:
>
> ```
> frontend_intern
> ├── users (e.g., test users)
> └── notes (sample CRUD data)
> ```

###### **Option 2 — Using MongoDB Shell / CLI**

If you prefer using terminal commands (and have MongoDB tools installed):

```bash
# Import users
mongoimport --db frontend_intern --collection users --file ./mongo-export/users.json --jsonArray

# Import notes
mongoimport --db frontend_intern --collection notes --file ./mongo-export/notes.json --jsonArray
```

> Replace `./mongo-export/` with your folder path if different.

###### **Option 3 — Using Docker (for modern MongoDB toolset)**

```bash
docker run --rm -v ${PWD}/mongo-export:/data mongo:6.0 bash -c \
  "mongoimport --db frontend_intern --collection users --file /data/users.json --jsonArray && \
   mongoimport --db frontend_intern --collection notes --file /data/notes.json --jsonArray"
```

---

##### ⚙️ Verify the Import

Run the following in MongoDB shell or Compass to confirm:

```bash
show dbs
use frontend_intern
show collections
db.users.countDocuments()
db.notes.countDocuments()
```

```bash
cd backend
npm install
```
Then in another terminal
```bash
cd frontend
npm install
```
If the counts are non-zero — ✅ you’re ready to start the app!

### 3️⃣ Environment setup

Create `.env` files for both backend and frontend.

**Backend (`/backend/.env`):**

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/frontend_intern
JWT_SECRET=Mohammed_Zahid_Wadiwale_a_strong_secret
JWT_EXPIRES_IN=7d
```

**Frontend (`/frontend/.env.local`):**

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## ▶️ Run the app

### Start backend

```bash
cd backend
npm run dev
```

### Start frontend

```bash
cd frontend
npm run dev
```

Then visit 👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🧪 Postman Collection

A full-featured **Postman Collection** is included:
`postman_collection.json`

### Setup:

1. Import `postman_collection.json` into Postman.
2. Create an environment with:

   * `baseUrl` → `http://localhost:5000`
   * `jwt` → *(leave empty initially)*
3. Run:

   * `Auth - Register`
   * `Auth - Login` → automatically saves JWT token
   * Then test CRUD routes for `/api/notes`.

### Endpoints Summary

| Method   | Endpoint             | Description         |
| -------- | -------------------- | ------------------- |
| `POST`   | `/api/auth/register` | Register new user   |
| `POST`   | `/api/auth/login`    | Login & receive JWT |
| `GET`    | `/api/auth/profile`  | Get current user    |
| `PUT`    | `/api/auth/profile`  | Update user         |
| `GET`    | `/api/notes`         | List notes          |
| `POST`   | `/api/notes`         | Create note         |
| `GET`    | `/api/notes/:id`     | Get single note     |
| `PUT`    | `/api/notes/:id`     | Update note         |
| `DELETE` | `/api/notes/:id`     | Delete note         |

---

## 📊 Charts on Dashboard

The dashboard visualizes user activity and notes analytics:

* 📈 **Line Chart:** Notes created over past 7 days
* 🟢 **Doughnut Chart:** Notes by visibility (Public vs Private)
* 🔵 **Bar Chart:** Notes per weekday
* 🟣 **Radar Chart:** Keyword or topic frequency
* 🔴 **Pie Chart:** Monthly item distribution

All powered by **Chart.js + react-chartjs-2**, with smooth animations.

---

## 🌈 Frontend Technologies

| Library         | Purpose                          |
| --------------- | -------------------------------- |
| **Next.js**     | Framework for React with SSR/SSG |
| **TailwindCSS** | Utility-first styling            |
| **Bootstrap 5** | Grid, buttons, responsiveness    |
| **AOS**         | Scroll animations                |
| **Anime.js**    | Micro animations and transitions |
| **Three.js**    | 3D particle backgrounds          |
| **Axios**       | API requests                     |
| **Chart.js**    | Data visualization               |
| **React Icons** | Vector icons                     |

---

## 🔒 Backend Technologies

| Library             | Purpose                     |
| ------------------- | --------------------------- |
| **Express.js**      | Core web server             |
| **Mongoose**        | MongoDB ORM                 |
| **bcryptjs**        | Password hashing            |
| **jsonwebtoken**    | JWT-based authentication    |
| **dotenv**          | Environment config          |
| **cors**            | Cross-Origin setup          |
| **morgan**          | Logging middleware          |
| **Validator / Joi** | Input validation (optional) |

---

## 🧰 Scripts

| Command         | Description             |
| --------------- | ----------------------- |
| `npm run dev`   | Start dev server        |
| `npm run build` | Build production bundle |
| `npm start`     | Run production build    |
| `npm run lint`  | Run lint checks         |

---

## 📸 Visuals

![Dashboard Preview](Project.gif)

> Beautiful dashboard with charts, glassmorphism, and live data.

---

## 👨‍💻 Author

**Mohammed Zahid Wadiwale**
📍 Mumbai, Maharashtra, India
💼 Full Stack Developer/DevOps
📧 [zahid.wadiwale1234@gmail.com](mailto:zahid.wadiwale1234@gmail.com)
🔗 [LinkedIn](#) | [GitHub](#)

---

## ☁️ Deployment Tips

* Use **Vercel** for frontend deployment (auto Next.js optimization)
* Use **Render / Railway / Heroku / AWS EC2 / Azure VMS Scale Set/ Azure VM** for backend
* Set environment variables on both ends (JWT secret, DB URI, API URL)

---

## 🧱 Roadmap

* [ ] Integrate AI-generated trading insights
* [ ] Add WebSocket notifications for live updates
* [ ] Expand analytics dashboard
* [ ] Add collaborative note sharing
* [ ] Deploy a PWA version

---

## ⚖️ License

This project is open-source under the **MIT License**.
Feel free to modify, distribute, and use it with credit.

---

> *“Build, track, and analyze — your crypto companion made for modern web.”*

```

