// Stand-in for the booking API, for trying the booking popup locally: npm run mock:booking
// Needs NEXT_PUBLIC_BOOKING_API_URL=http://localhost:3002/api/v1 in .env.local.
// Nothing is saved and no emails are sent.
import http from "node:http";

const DAY = 864e5;
const send = (res, status, body) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body ? JSON.stringify(body) : undefined);
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "OPTIONS") return send(res, 204);

    if (req.method === "GET" && url.pathname.endsWith("/bookings/availability")) {
      const from = Date.parse(url.searchParams.get("from"));
      const to = Date.parse(url.searchParams.get("to"));
      if (!(to >= from) || to - from > 62 * DAY) return send(res, 400, { error: { message: "Invalid date range" } });
      const days = {};
      for (let t = from; t <= to; t += DAY) {
        const weekend = [0, 6].includes(new Date(t).getUTCDay());
        // 09:00–17:00 in Addis Ababa (UTC+3), every 30 minutes
        const slots = Array.from({ length: 16 }, (_, i) => t + (6 * 60 + i * 30) * 6e4);
        days[new Date(t).toISOString().slice(0, 10)] = weekend
          ? []
          : slots.filter((s) => s > Date.now()).map((s) => new Date(s).toISOString());
      }
      return send(res, 200, { success: true, data: { timezone: "Africa/Addis_Ababa", slotMinutes: 30, days } });
    }

    if (req.method === "POST" && url.pathname.endsWith("/bookings")) {
      req.resume();
      return req.on("end", () => {
        console.log("Test booking received (not saved)");
        send(res, 201, { success: true, data: {} });
      });
    }
    send(res, 404, { error: { message: "Not found" } });
  })
  .listen(3002, "127.0.0.1", () => console.log("Mock booking API on http://localhost:3002/api/v1"));
