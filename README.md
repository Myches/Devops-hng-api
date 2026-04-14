# Personal API 

A minimal REST API built with Node.js and Express, deployed on AWS EC2 
behind an Nginx reverse proxy with SSL.

## Run Locally

```bash
git clone https://github.com/Myches/Devops-hng-api
cd hng-stage1-api
npm install
node index.js
```

App runs on http://127.0.0.1:3000

## Endpoints

| Endpoint  | Method | Response |
|-----------|--------|----------|
| /         | GET    | {"message": "API is running"} |
| /health   | GET    | {"message": "healthy"} |
| /me       | GET    | {"name": "Michael Andorful", "email": "andorfulmichaelebo@gmail.com", "github": "https://github.com/Myches"} |

All endpoints return Content-Type: application/json and HTTP 200.

## Live URL

https://andorful.duckdns.org
