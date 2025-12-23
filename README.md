# Express Starter Template

A production-ready Express.js starter template written in TypeScript. This is an express starter template designed to help you jumpstart your backend development.

## Features

- **TypeScript**: Typed development with TS-Node-Dev.
- **Testing**: Integrated with [Vitest](https://vitest.dev/) and Supertest for fast unit and integration testing.
- **Security**: Pre-configured with [Helmet](https://helmetjs.github.io/) for setting various HTTP headers.
- **CORS**: Cross-Origin Resource Sharing enabled.
- **Logging**: Request logging with [Morgan](https://github.com/expressjs/morgan).
- **Environment Management**: Configuration via `.env` files using [dotenv](https://github.com/motdotla/dotenv).
- **Error Handling**: Centralized error and 404 handling middlewares.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd express-starter
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Setup environment variables**:
    Copy the `.env.example` file to `.env`:
    ```bash
    cp .env.example .env
    ```
    Adjust the variables in `.env` as needed.

4.  **Run in development mode**:
    ```bash
    npm run dev
    ```

## Scripts

- `npm run dev`: Starts the application in development mode with auto-reload.
- `npm run build`: Compiles the TypeScript code to JavaScript in the `dist/` directory.
- `npm start`: Runs the compiled application from the `dist/` directory.
- `npm test`: Runs the test suite using Vitest.
- `npm run test:watch`: Runs tests in watch mode.
- `npm run test:coverage`: Generates a test coverage report.

## Project Structure

```text
src/
├── config/         # Configuration files (env, etc.)
├── controllers/    # Request handlers
├── middlewares/    # Custom Express middlewares
├── routes/         # API route definitions
├── types/          # TypeScript type definitions
├── utils/          # Utility functions and loggers
├── app.ts          # Express application setup
└── server.ts       # Server entry point
```

## API Endpoints

- `GET /api/health`: Health check endpoint.
- `GET *`: 404 Not Found handler.

## License

This project is licensed under the [ISC License](LICENSE).
