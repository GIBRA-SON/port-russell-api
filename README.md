# Port de plaisance Russell

## Installation

npm install
node server.js

## Routes principales

### Auth
POST /login
GET /logout

### Catways
GET /catways
POST /catways
PUT /catways/:id
DELETE /catways/:id

### Réservations
GET /catways/:id/reservations
POST /catways/:id/reservations

### Users
GET /users
POST /users

## Compte test

email: test@mail.com  
password: 123456