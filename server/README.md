# Mini E-commerce Checkout API

## About the Project

Mini E-commerce Checkout is a backend application built with NestJS for managing products, orders and inventory in an online store.

The main goal of this project is to implement a reliable checkout process that handles order creation, product stock management and data consistency using MongoDB transactions.

## Technologies

- **Node.js** — JavaScript runtime environment
- **NestJS** — Backend framework
- **TypeScript** — Programming language
- **MongoDB** — NoSQL database
- **Mongoose** — MongoDB ODM
- **class-validator** — Request data validation
- **Swagger** — API documentation
- **Jest** — Unit testing
- **ts-jest** — TypeScript support for Jest
- **nestjs-pino** — Structured HTTP request logging
- **pino-pretty** — Human-readable log formatting
- **Multer** — Multipart file upload handling

## Implemented Features

### Product Management

- Create products with image uploads.
- Store product information in MongoDB.
- Retrieve product information.
- Manage product stock.
- Store uploaded product images locally.
- Serve uploaded images as static files.

### Image Upload

- Implemented product image uploads using multipart/form-data.
- Integrated Multer with NestJS FileInterceptor.
- Store uploaded images locally in the server uploads directory.
- Serve uploaded images through a static file endpoint.
- Store image metadata, including file path and original filename, with product information.

### Order Management

- Create orders containing multiple products.
- Retrieve product information using `productId`.
- Prevent duplicate product IDs within an order.
- Validate product existence and availability.
- Calculate individual product subtotals.
- Calculate the total order price on the backend.
- Store orders and their product references in MongoDB.
- Retrieve complete product information using Mongoose `populate`.
- Support order statuses.

### Inventory Management

- Validate available stock before order creation.
- Prevent orders exceeding available stock.
- Update product stock using atomic database operations.
- Handle concurrent stock updates.
- Use MongoDB transactions to maintain consistency between order creation and stock updates.

### Logging

- Integrated Pino for structured HTTP request logging.
- Configured human-readable log formatting using pino-pretty.
- Added automatic logging of HTTP methods, URLs, response status codes and response times.
- Configured sensitive data redaction for request headers, including cookies and authorization tokens.

### Testing

- Configured Jest and ts-jest for unit testing.
- Configured Jest module mapping to support TypeScript import aliases.
- Implemented unit tests for `OrderService`.

**OrderService test coverage:**

- Product retrieval.
- Subtotal and total price calculations.
- Product stock reduction.
- Order creation and repository method calls.
- MongoDB transaction execution.
- Session cleanup.
- Order response structure validation.

### Code Organization

- Configured TypeScript path aliases for cleaner imports:
  - `@common`
  - `@order`
  - `@product`
  - `@database`
- Organized test mocks and test data into a separate file.

## Installation and Setup

### Requirements

Before running the project, make sure you have:

- Node.js
- npm
- MongoDB Atlas or a MongoDB Replica Set

**Note:** MongoDB transactions require a Replica Set.

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Go to the Server Directory

```bash
cd checkoutFlow/server
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=3001
MONGODB_URI=your_mongodb_connection_string
```

Replace the connection string with your MongoDB connection URL.

### 5. Run the Application

Start in development mode:

```bash
npm run start:dev
```

Build the application:

```bash
npm run build
```

Start in production mode:

```bash
npm run start:prod
```

## Running Tests

Run all unit tests:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:cov
```

## API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api
```

Use Swagger to explore and test the available API endpoints.

## Docker Setup

The backend and MongoDB database can be run locally using Docker and Docker Compose.

### Prerequisites

- Docker Desktop
- Docker Compose

### Configuration

Configure the environment variables in the `.env` file:

```env
PORT=3001
MONGODB_URI=mongodb://mongo:27017/checkoutflow
```

### Build and Start Containers

Run the following command from the server directory:

```bash
docker compose up --build -d
```

This command builds the backend Docker image and starts the backend and MongoDB containers.

### Container Management

Check running containers:

```bash
docker compose ps
```

View container logs:

```bash
docker compose logs -f
```

Stop containers:

```bash
docker compose down
```

### MongoDB Persistence

MongoDB data is stored in a Docker named volume (`mongo_data`) to preserve database records across container restarts and recreation.

Uploaded product images are stored in a local `uploads` directory and mounted into the backend container.

### Access

- **Backend API:** http://localhost:3001/api
- **Swagger Documentation:** http://localhost:3001/api
- **MongoDB:** mongodb://localhost:27017

MongoDB can also be accessed and managed using MongoDB Compass.

## Order Creation Process

When a new order is submitted, the backend performs the following operations:

1. Validates the request and checks for duplicate product IDs.
2. Retrieves product information from the database.
3. Checks product availability and stock quantities.
4. Calculates each product's subtotal using the database price.
5. Decreases product stock.
6. Calculates the total order price.
7. Creates the order and populates product information.
8. Commits the transaction if all operations succeed.

If any operation fails, the transaction is rolled back to prevent partial database updates.

## Data Consistency and Stock Management

Stock updates include a condition that ensures sufficient inventory is available before reducing the quantity.

Order creation and stock updates are executed within a MongoDB transaction. This helps maintain data consistency and prevents overselling when multiple orders attempt to purchase the same product concurrently.

## Additional Information

- Product prices are retrieved from the database.
- Order subtotals and totals are calculated on the backend.
- Client-provided prices are not used for order calculations.
- Duplicate product IDs within a single order are not allowed.
- Authentication and authorization are not implemented at this stage.
