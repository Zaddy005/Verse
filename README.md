# Verse

A social blogging app where people write posts and follow each other. It started as a simple blog for fun and grew into a small social media project. Built with Express, EJS and MongoDB.

Some social features are still in progress (see below).

## Features

- Register, log in and log out
- Passwords hashed with bcrypt
- Sessions stored in MongoDB
- Create and read blog posts with readable slug URLs
- Flash messages

### In progress

- Edit and delete your own posts
- User profiles
- Follow users and see their posts in your feed

### Planned

- Likes and comments
- Infinite scroll
- Photos in posts
- Notifications
- Direct messages between friends (users who follow each other)

## Tech stack

- **Server:** Node.js, Express 5
- **Views:** EJS, Tailwind CSS 4
- **Database:** MongoDB, Mongoose
- **Auth:** express-session, connect-mongo, bcryptjs

## Getting started

You need Node.js 20.19 or newer, and a MongoDB database (local or MongoDB Atlas).

1. Clone the repository and go into the project folder.

2. Install the packages:

   ```bash
   npm install
   npm install -D nodemon
   ```

3. Create a `.env` file in the project folder:

   ```env
   PORT=3000
   SESSION_SECRET=change-this-to-a-long-random-string
   PASSWORD=change-this-to-a-mongodb-password
   MONGO_URI=change-this-to-mongodb-uri
   ```

   For MongoDB Atlas, use your connection string as `MONGO_URI`. If it contains `<db_password>`, also add `PASSWORD=your_database_password`.

4. Build the CSS:

   ```bash
   npm run build:css
   ```

5. Start the server:

   ```bash
   npm start
   ```

6. Open <http://localhost:3000>.

While working on styles, run `npm run dev:css` in a second terminal.

## Project structure

```text
config/        database connection
controllers/   request logic
middlewares/   login and permission checks
models/        Mongoose schemas
public/        CSS and other static files
routes/        URL definitions
views/         EJS templates
app.js         entry point
```
