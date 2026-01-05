import { api } from "@/lib/eden";

export default async function Page() {
  const message = await api.get();

  return <h1>Hello, {message.data}</h1>;
}
