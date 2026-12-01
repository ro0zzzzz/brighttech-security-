import http from "node:http";

const receivedPayloads = [];
const mockServer = http.createServer((req, res) => {
  if (req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      receivedPayloads.push(JSON.parse(body));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ received: true }));
    });
    return;
  }
  res.writeHead(404);
  res.end();
});

await new Promise((resolve) => mockServer.listen(3098, "127.0.0.1", resolve));

try {
  const res = await fetch("http://127.0.0.1:3099/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Safe Webhook Test",
      phone: "01700000000",
      area: "Faridganj",
      service: "CCTV Camera Solutions",
      message: "Verifying configurable webhook delivery to safe local test receiver.",
    }),
  });
  const json = await res.json();
  console.log("API Response:", JSON.stringify(json));
  console.log("Mock Receiver Count:", receivedPayloads.length);
  if (receivedPayloads.length > 0) {
    console.log("Mock Receiver Payload Keys:", Object.keys(receivedPayloads[0]).join(", "));
  }
} finally {
  mockServer.close();
}
