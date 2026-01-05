import { Elysia } from "elysia";

const app = new Elysia({ prefix: "/api" })
  .get("/", "Hello Nextjs")
  .post("/user", ({ body }) => body, {
    body: treaty.schema("User", {
      name: "string",
    }),
  });

export type app = typeof app;

export const GET = app.fetch;
export const POST = app.fetch;
