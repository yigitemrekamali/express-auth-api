# Express Authentication API

A TypeScript-based REST API implementing user authentication using Express.js and MongoDB with Mongoose.

## Features

- User registration with password hashing
- User login with secure password comparison
- MongoDB integration using Mongoose and Typegoose
- TypeScript for type safety
- Express.js for routing and middleware

## Prerequisites

- Node.js (>=16.20.1)
- MongoDB running locally or a MongoDB Atlas connection string

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with:

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

## Project Structure

- `server.ts` - Main application entry point
- `user.ts` - User model definition using Typegoose
- `routes/auth.ts` - Authentication routes and logic
- `tsconfig.json` - TypeScript configuration

## API Endpoints

### POST /register

Register a new user

**Request body:**

```json
{
  "username": "string",
  "password": "string"
}
```

### POST /login

Login with existing credentials

**Request body:**

```json
{
  "username": "string",
  "password": "string"
}
```

## Technologies Used

- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- @typegoose/typegoose - TypeScript models
- bcrypt - Password hashing
- TypeScript - Programming language

## Running the Application

```bash
npm start
```

The server will start on http://localhost:3000 by default.
