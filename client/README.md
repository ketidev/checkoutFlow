# Mini E-commerce Checkout — Frontend

## About the Project

Mini E-commerce Checkout is a frontend application built with Next.js, React and TypeScript for managing products, shopping carts and orders.

The application provides product management, inventory-aware cart functionality and order creation through integration with a NestJS backend API.

The project focuses on reusable components, structured application architecture, state management and a reliable checkout experience.

## Technologies

- **Next.js** — React framework
- **React** — UI library
- **TypeScript** — Programming language
- **Tailwind CSS** — Utility-first CSS framework
- **Zustand** — State management
- **Axios** — HTTP client
- **React Hook Form** — Form management and validation
- **Lucide React** — Icon library

## Implemented Features

### Product Management

- Display product listings and product information.
- Create products with image uploads.
- Preview product images.
- Display product stock availability.
- Integrate product operations with the backend API.

### Shopping Cart

- Add products to the shopping cart.
- Prevent adding products with zero available stock.
- Validate product quantities against available inventory.
- Prevent selecting quantities exceeding available stock.
- Update cart item quantities.
- Remove individual items from the cart.
- Clear all cart items.
- Calculate individual item subtotals.
- Calculate the total cart price.

### Order Management

- Create orders using shopping cart items.
- Display the order list.
- Submit order requests to the backend.
- Retrieve and display order information.

### State Management

- Manage shopping cart state using Zustand.
- Persist cart data using Zustand Persist.
- Centralize cart operations and state updates in the cart store.
- Maintain cart state across page reloads.

### API Integration

- Integrate with the NestJS backend API.
- Centralize HTTP requests using Axios.
- Organize API operations using services and facades.
- Centralize API error handling.
- Manage global loading state for API requests.

### UI and Components

- Reusable table components.
- Reusable dialogs and confirmation dialogs.
- Dynamic form inputs and custom select components.
- Toast notifications.
- Responsive application layout.
- Reusable UI components.

## Project Architecture

The application follows a feature-based architecture to separate business features, shared components and application logic.

```text
src/
├── features/
│   ├── products/
│   ├── cart/
│   └── orders/
│
├── shared/
│   ├── components/
│   ├── services/
│   ├── types/
│   └── ...
│
└── ...
```

### Architectural Principles

- **Feature-based structure** — Organizes code by business functionality.
- **Services** — Handle HTTP communication with the backend.
- **Facades** — Coordinate API operations, loading states and error handling.
- **Stores** — Manage application state using Zustand.
- **Shared Components** — Provide reusable UI elements.
- **TypeScript Types** — Maintain type safety across the application.

## Installation and Setup

### Requirements

- Node.js
- npm
- Running backend API

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Client Directory

```bash
cd checkoutFlow/client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the client directory:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
```

Replace the URL with your backend API address.

### 5. Run the Application

Start in development mode:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Start in production mode:

```bash
npm run start
```

The application is available at:

```text
http://localhost:3000
```

## Backend Integration

The frontend communicates with a NestJS backend responsible for:

- Product management and image uploads.
- Inventory and stock management.
- Order creation and retrieval.
- Server-side price calculations.
- Transaction-based checkout processing.

The backend is responsible for validating inventory and maintaining data consistency during order creation.

## Additional Information

- Product prices and order totals are calculated and validated by the backend.
- Cart data is persisted locally in the browser.
- Cart quantity validation uses available product stock.
