# Node.js Rate Limiter (MVC)

This project is a Node.js backend service that enforces a per-user rate limit using the MVC (Model-View-Controller) pattern. It uses Express, MongoDB (with Mongoose), and Redis for rate limiting. Postman is used for API testing.

# Rate Limiter Backend (My Project)

This is a Node.js backend project I built to practice the MVC pattern and rate limiting. Here’s how I set it up and what it does:

## How I Built It

1. **Project Initialization**
   - I started with `npm init -y` to quickly create a package.json file.

2. **Dependencies**
   - I installed the main packages I needed: Express for the server, Mongoose for MongoDB, Redis for rate limiting, and dotenv for environment variables.
   - Command: `npm install express mongoose redis dotenv`

3. **Folder Structure (MVC)**
   - I organized my code using the MVC pattern:
     - `models/` for the Mongoose schema (User requests)
     - `controllers/` for the logic
     - `routes/` for the API endpoints
     - `config/` for database and Redis setup
     - `services/` for the rate limiter logic

4. **Database & Config**
   - I put my MongoDB and Redis connection strings in a `.env` file, like this:
     ```
     MONGODB_URI=mongodb://localhost:27017/Ratelimiter
     REDIS_URL=redis://...
     PORT=10000
     ```

5. **Rate Limiting**
   - I used Redis to make sure each user can only make 5 requests per minute.

6. **Routes**
   - `POST /request` — expects a JSON body with `userId`, `name`, `password`, and `email`. It checks the rate limit and logs the request.
   - `GET /request` — returns all user/request records from the database.

7. **Testing**
   - I used Postman to test my API:
     - For POST: Set the method to POST, URL to `http://localhost:10000/request`, and the body to raw JSON, for example:
       ```json
       {
         "userId": "user123",
         "name": "John Doe",
         "password": "yourpassword",
         "email": "john@example.com"
       }
       ```
     - I sent more than 5 requests in a minute to make sure the rate limiter worked.
     - For GET: I just used GET on the same URL to see all records.

## How to Run My Project

1. Make sure MongoDB and Redis are running on your machine (or update the `.env` file for remote servers).
2. Run `npm install` to get all dependencies.
3. Start the server with:
   ```
   npm start
   ```
   or, if you want auto-reload,
   ```
   nodemon server.js
   ```

## Notes

- Double-check your `.env` file for the right connection strings.
- This backend is ready for a frontend or more features if you want to add them!

  nodemon server.js

## Notes

- Make sure your `.env` file is configured correctly.
- The backend is ready for frontend integration or further extension.

# Rate Limit MVC Node.js Service

This project implements a Node.js backend using the MVC pattern. It provides a POST /request endpoint that enforces a rate limit of 5 requests per minute per user, storing request data in MongoDB.

## Features

- POST /request: Accepts `userId` in the body, returns "Allowed" or "Rate Limit Exceeded".
- Rate limit: 5 requests/minute per user.
- Data stored in MongoDB.

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Start MongoDB locally (default URI: mongodb://localhost:27017/rate_limit_mvc).
3. Start the server:
   ```
   npm start
   ```

## Example Request

```
POST http://localhost:3000/request
Content-Type: application/json

{
  "userId": "user123"
}
```
