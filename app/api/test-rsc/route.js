import { decodeReply } from "react-server-dom-webpack/server";
import { Readable } from "node:stream";

export async function POST(req) {
  try {
    // Lấy raw body từ request
    const raw = await req.text();

    // Chuyển raw string thành Node Readable Stream
    const stream = Readable.from([raw]);

    // Decode React Server Components payload
    const result = await decodeReply(stream);

    return Response.json({ success: true, result });
  } catch (err) {
    console.error("Decode error:", err);
    return Response.json({ success: false, error: String(err) });
  }
}
