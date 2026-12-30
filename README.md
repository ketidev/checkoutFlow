# CheckoutFlow

**CheckoutFlow** is a full-stack e-commerce application designed to manage products, shopping carts, orders and inventory.

The application provides product management with image uploads, cart functionality with stock validation and order processing. It ensures accurate order calculations, prevents purchases exceeding available stock and maintains data consistency through MongoDB transactions.

The project is organized into two separate applications:
- **Client:** Next.js, React, TypeScript, Tailwind CSS and Zustand.
- **Server:** NestJS, TypeScript, MongoDB and Mongoose, Jest (Unit Testing).

The backend handles business logic, product and order management and inventory operations, while the frontend provides an interactive shopping experience.

### Deployment

The application is deployed on [Render](https://render.com/).

- **Frontend:** [https://checkout-client.onrender.com/products](https://checkout-client.onrender.com/products)
- **Backend (Swagger):** [https://checkout-api-e0la.onrender.com/api](https://checkout-api-e0la.onrender.com/api)

- **Frontend Hosting:** Render Web Service.
- **Backend Hosting:** Render Web Service (Docker).
