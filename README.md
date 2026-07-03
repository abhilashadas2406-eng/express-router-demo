# Express Router Demo

A simple Express server demonstrating:
- Route params, query params, request body
- Inbuilt middleware (`express.json`, `express.urlencoded`, `express.static`)
- Third-party middleware (`morgan`)
- Custom middleware that logs **Request URL, Method, Time, and IP** for every request

## Setup

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

## Routes

| Method | Route | Uses | Description |
|--------|-------|------|-------------|
| GET | `/` | - | Health check |
| GET | `/api/users` | - | Get all users |
| GET | `/api/users/:id` | **route param** | Get one user by id |
| GET | `/api/search?name=&minAge=` | **query params** | Filter users |
| POST | `/api/users` | **req.body** | Create a user `{ name, age }` |
| PUT | `/api/users/:id` | **route param + req.body** | Update a user |
| DELETE | `/api/users/:id` | **route param** | Delete a user |

## Middleware

- **Inbuilt:** `express.json()`, `express.urlencoded()`, `express.static()`
- **Third-party:** `morgan('dev')`
- **Custom:** `requestLogger` — logs `Time | Method | URL | IP` for every incoming request to the console

## Example requests

```bash
curl http://localhost:3000/api/users
curl http://localhost:3000/api/users/1
curl "http://localhost:3000/api/search?name=a&minAge=20"
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"Neha","age":19}'
curl -X PUT http://localhost:3000/api/users/1 -H "Content-Type: application/json" -d '{"age":21}'
curl -X DELETE http://localhost:3000/api/users/1
```
