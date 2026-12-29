export const environment = {
  backendUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api",
} as const;
