// Lightweight local MQTT broker using aedes.
// Usage:
//   npm install aedes
//   node mqtt-local-broker.js
// Broker will listen on MQTT_PORT (default 1883).

const net = require("net");
const aedes = require("aedes")();

const PORT = Number(process.env.MQTT_PORT || 1883);

const server = net.createServer(aedes.handle);

server.listen(PORT, () => {
  console.log(`Local MQTT broker listening on mqtt://localhost:${PORT}`);
});

aedes.on("client", (c) => console.log("Client connected", c?.id || ""));
aedes.on("clientDisconnect", (c) => console.log("Client disconnected", c?.id || ""));
aedes.on("publish", (p, c) => {
  // Ignore $SYS and internal publishes
  if (p?.topic && !p.topic.startsWith("$SYS")) {
    console.log("Publish", p.topic.toString(), "payload:", p.payload.toString(), "client:", c?.id || "server");
  }
});

process.on("SIGINT", () => {
  console.log("Shutting down MQTT broker...");
  server.close(() => process.exit(0));
});
