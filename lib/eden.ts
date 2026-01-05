import { app } from "@/app/api/[[...slug]]/route";
import { treaty } from "@elysiajs/eden";

// this require .api to enter /api prefix
export const api = treaty<app>("localhost:3000").api;
