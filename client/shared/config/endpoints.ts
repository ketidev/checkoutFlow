const API_ENDPOINTS = {
  products: {
    root: "/products",
    byId: (id: string) => `/products/${id}`,
    create: "/products/create",
  },
  orders: {
    root: "/orders",
  },
} as const;

export default API_ENDPOINTS;
