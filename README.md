# Shorty - Full-Stack URL Shortener

A production-ready full-stack URL shortener application built with React, Node.js, Express, and MongoDB.

## Features

- Shorten long URLs into clean, memorable links.
- Custom alias support (e.g., `shorty.com/my-campaign`).
- Link expiration (set a date when the link becomes inactive).
- Click tracking and basic analytics.
- Modern, responsive, and beautiful UI with Tailwind CSS.
- Rate limiting and secure headers.
- Copy to clipboard functionality.

## Folder Structure

```
├── backend/                  # Node.js Express Server
│   ├── config/               # Database connection logic
│   ├── controllers/          # Request handlers
│   ├── middleware/           # Custom Express middlewares (error handling, etc.)
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express API routes
│   ├── .env                  # Backend environment variables
│   ├── package.json          
│   └── server.js             # Entry point
│
├── frontend/                 # React Vite Application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── services/         # API integration (Axios)
│   │   ├── App.jsx           # Main application view
│   │   ├── index.css         # Tailwind global styles
│   │   └── main.jsx          # React entry point
│   ├── .env                  # Frontend environment variables
│   ├── tailwind.config.js    
│   ├── postcss.config.js     
│   └── package.json          
└── README.md                 # This documentation
```

## Local Development

### 1. Database Setup
You will need MongoDB running locally or a MongoDB Atlas URI.
Update the `backend/.env` file with your `MONGO_URI`.

### 2. Backend
```bash
cd backend
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
The app will start on `http://localhost:5173`.

---

## API Documentation

### Base URL: `http://localhost:5000`

### 1. Shorten URL
- **Endpoint:** `POST /api/url/shorten`
- **Rate Limit:** 100 requests per 15 minutes per IP.
- **Body payload:**
  ```json
  {
    "originalUrl": "https://example.com/very/long/path",
    "customAlias": "my-promo", // Optional
    "expiresAt": "2026-12-31T23:59:59Z" // Optional
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "originalUrl": "https://example.com/very/long/path",
    "shortUrl": "http://localhost:5000/my-promo",
    "urlCode": "my-promo",
    "clicks": 0,
    "createdAt": "2026-04-23T12:00:00.000Z"
  }
  ```

### 2. Get URL History
- **Endpoint:** `GET /api/url/history`
- **Response (200 OK):**
  ```json
  [
    {
      "_id": "...",
      "originalUrl": "...",
      "shortUrl": "...",
      "clicks": 5,
      "createdAt": "..."
    }
  ]
  ```

### 3. Redirect
- **Endpoint:** `GET /:code`
- **Description:** Redirects the user to the `originalUrl` associated with the short code. Increments the `clicks` counter.
- **Response:**
  - `302 Redirect` to original URL.
  - `404 Not Found` if code doesn't exist.
  - `410 Gone` if the URL has expired.

---

## Deployment Steps

### 1. Database (MongoDB Atlas)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a cluster.
2. Create a database user with read/write privileges.
3. Allow access from anywhere (`0.0.0.0/0`) in Network Access.
4. Get your connection string (URI).

### 2. Backend Deployment (Render)
1. Push your code to a GitHub repository.
2. Go to [Render](https://render.com/) and create a new **Web Service**.
3. Connect your repository.
4. **Root Directory:** `backend`
5. **Build Command:** `npm install`
6. **Start Command:** `npm start`
7. **Environment Variables:**
   - `NODE_ENV`: `production`
   - `MONGO_URI`: *<Your Atlas URI>*
   - `BASE_URL`: *<Your Render URL (e.g., https://your-app.onrender.com)>*
   - `FRONTEND_URL`: *<Your Vercel URL (e.g., https://your-frontend.vercel.app)>*

### 3. Frontend Deployment (Vercel)
1. Go to [Vercel](https://vercel.com/) and create a new project.
2. Import your GitHub repository.
3. **Framework Preset:** Vite
4. **Root Directory:** `frontend`
5. **Environment Variables:**
   - `VITE_API_URL`: *<Your Render URL /api (e.g., https://your-app.onrender.com/api)>*
6. Click **Deploy**.

> Note: Update the `FRONTEND_URL` on Render to match your final Vercel domain to ensure CORS works properly. Update `BASE_URL` on Render to match its own domain so shortened links are generated correctly.
