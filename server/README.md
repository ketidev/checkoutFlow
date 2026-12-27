# Mini E-commerce Checkout API

## About the Project

Mini E-commerce Checkout is a backend application for managing products and orders in an online store.

The main goal of this project is to create orders, manage product stock, and save order data safely in the database.

## Technologies

- **Node.js** — JavaScript runtime environment
- **NestJS** — Backend framework
- **TypeScript** — Programming language
- **MongoDB** — NoSQL database
- **Mongoose** — MongoDB ODM
- **class-validator** — Data validation
- **Swagger** — API documentation

## Implemented Features

### Product Management

- Create products.
- Save product information in MongoDB.
- Get product information.
- Manage product stock.

### Order Management

- Create orders with multiple products.
- Get product information using `productId`.
- Prevent duplicate product IDs in one order.
- Check if products exist and are available.
- Calculate the `subtotal` for each product.
- Calculate the total order price on the backend.
- Save orders and their products in MongoDB.
- Get full product information in orders using `populate`.
- Support order statuses.

### Inventory Management

- Check product stock before creating an order.
- Prevent customers from buying more products than are available.
- Update product stock using atomic operations.
- Protect stock when multiple orders are created at the same time.
- Use MongoDB Transactions for order creation and stock updates.

## Installation and Setup

### Requirements

Before running the project, make sure you have:

- Node.js
- npm
- MongoDB Atlas or a MongoDB Replica Set

MongoDB Transactions require a Replica Set.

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

### 4. Set Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=3000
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

## API Documentation

API documentation is available through Swagger UI:

```text
http://localhost:3000/api
```

You can use Swagger to view and test the available API endpoints.

## Order Creation Process

When a new order is created, the backend performs these steps:

1. Checks if the request contains duplicate product IDs.
2. Gets product information from the database.
3. Checks if enough stock is available.
4. Calculates each product's `subtotal` using the prices stored in the database.
5. Decreases product stock.
6. Calculates the total order price.
7. Creates the order and gets full product information.
8. Commits the transaction if all operations are successful.

If any operation fails, the transaction is rolled back. This helps prevent incomplete changes in the database.

## Data Consistency and Stock Management

The application uses MongoDB's atomic `findOneAndUpdate()` operation to update product stock.

Before updating stock, it checks if the available quantity is enough for the order.

Order creation and stock updates are handled inside a MongoDB Transaction.

This helps prevent stock problems when multiple orders try to buy the same product at the same time.

## Additional Information

- Product prices are taken from the database.
- Order totals are calculated on the backend.
- Prices sent by the client are not used for order calculations.
- Duplicate product IDs in one order are not allowed.
- Authentication is not implemented at this stage.
