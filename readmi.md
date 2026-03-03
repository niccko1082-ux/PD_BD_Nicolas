# Supplier Management API

This is a Node.js project to manage suppliers. It uses two databases: **PostgreSQL** for the main data and **MongoDB** for logging actions and errors.

##  Features
- **PostgreSQL**: Stores all supplier information (CRUD).
- **MongoDB**: Saves a history (logs) of all actions and errors.
- **Express**: Handles the API routes and controllers.

## 🛠️ Requirements
- Node.js installed.
- Access to PostgreSQL and MongoDB databases.

##  Project Structure
- `src/config`: Database connections.
- `src/controllers`: Logic for the API.
- `src/routes`: API endpoints.
- `src/services`: Database queries.
- `src/models`: Data structure for MongoDB logs.

##  Installation
1. Clone this repository.
2. Install dependencies:
   
   npm install
3. Create a .env file in the root folder with your  database credentials (check .env.example).

## How to run
To start the server, run:
    `npm run dev`

## API endpoins
GET http://51.222.142.204:3000/suppliers: Get all suppliers.
GET http://51.222.142.204:3000/suppliers/:id: Get one supplier by ID.
POST http://51.222.142.204:3000/suppliers: Create a new supplier.
PUT http://51.222.142.204:3000/suppliers/:id: Update a supplier.
DELETE http://51.222.142.204:3000/suppliers/:id: Delete a supplier.
