const API_ENDPOINTS = {
  products: {
    root: "/products",
    byId: (id: string) => `/products/${id}`,
  },
} as const;

export default API_ENDPOINTS;
