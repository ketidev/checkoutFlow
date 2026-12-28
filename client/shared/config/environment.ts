export const environment = {
  backendUrl:
    process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3001/api",
} as const;
