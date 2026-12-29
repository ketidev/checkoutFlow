const API_ENDPOINTS = {
  products: {
    root: "/products",
    byId: (id: string) => `/products/${id}`,
    create: "/products/create",
  },
} as const;

export default API_ENDPOINTS;
