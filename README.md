# Star Wars & Weather Fusion API

## Overview
This project is a RESTful API built with NestJS and TypeScript that integrates Star Wars data (via SWAPI) with real-time weather information (via OpenWeatherMap). It features JWT authentication, caching, MySQL persistence, and a modular architecture for scalability and maintainability.

## Features
- **Star Wars Data**: Endpoints for people, planets, and films from SWAPI.
- **Weather Integration**: Get current weather for any city and fuse it with Star Wars character data.
- **JWT Authentication**: Register and login users, secure endpoints with JWT.
- **Caching**: Redis-compatible cache for external API responses to improve performance.
- **Persistence**: MySQL database for storing fused and custom data.
- **Swagger Documentation**: Interactive API docs at `/api/docs`.
- **Modular Structure**: Organized by domain (controllers, services, use-cases, dtos, entities, etc).

## Technologies
- NestJS
- TypeScript
- MySQL
- Redis (or in-memory cache)
- Swagger (OpenAPI)
- Axios
- ESLint & Prettier

## Endpoints
### Authentication
- `POST /api/v1/auth/register` — Register a new user
- `POST /api/v1/auth/login` — Login and receive JWT

### Star Wars
- `GET /api/v1/people` — List characters (pagination)
- `GET /api/v1/people/search?q=...` — Search characters
- `GET /api/v1/people/:id` — Get character by ID
- `GET /api/v1/planets` — List planets (pagination)
- `GET /api/v1/planets/search?q=...` — Search planets
- `GET /api/v1/planets/:id` — Get planet by ID
- `GET /api/v1/films` — List films (pagination)
- `GET /api/v1/films/search?q=...` — Search films
- `GET /api/v1/films/:id` — Get film by ID

### Weather & Fusion
- `GET /api/v1/fusioned?characterId=1&city=Lima` — Fuse character and weather data
- `POST /api/v1/saveData` — Store custom data
- `GET /api/v1/history` — Get history of stored data

### Cache Management
- `GET /api/v1/cache/stats` — Cache configuration and stats
- `DELETE /api/v1/cache/clear` — Clear all cache
- `DELETE /api/v1/cache/clear/:key` — Clear specific cache key
- `POST /api/v1/cache/warm-up` — Preload cache

### Health & Docs
- `GET /api/v1` — API documentation (JSON)
- `GET /api/v1/health` — Health check
- `GET /api/docs` — Swagger UI

## Setup
1. **Clone the repository**
   ```sh
   git clone <your-repo-url>
   cd technical-test-rimac-api
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`:
     ```sh
     cp .env.example .env
     ```
   - Edit `.env` and set your MySQL, JWT, Redis, and OpenWeatherMap API keys.

4. **Set up MySQL database**
   - Create a database named `starwars_weather_db` (or use your preferred name and update `.env`).
   - Make sure your MySQL server is running and accessible.

5. **(Optional) Set up Redis for caching**
   - Install and run Redis locally, or use a cloud Redis instance.
   - Update Redis connection settings in `.env` if needed.

6. **Run the server**
   ```sh
   npm run start:dev
   ```

7. **Access Swagger documentation**
   - Open [http://localhost:3000/api/docs](http://localhost:3000/api/docs) in your browser.

## Project Structure
```
src/
  api-v1/
    controllers/
    dtos/
    entities/
    guards/
    services/
    strategies/
    use-cases/
    config/
  app.controller.ts
  app.module.ts
  app.service.ts
  main.ts
```

## Environment Variables
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE`
- `JWT_SECRET`, `JWT_EXPIRES_IN`
- `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`
- `OPENWEATHER_API_KEY`

## Testing
- Use Swagger UI for manual testing.
- Automated tests can be added in the `test/` directory.

## License
MIT

## Author
Technical Test - Rimac
