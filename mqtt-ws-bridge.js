// MQTT -> WebSocket bridge for Factory Digital Twin
// Run: npm install mqtt ws
// Then: node mqtt-ws-bridge.js

const mqtt = require("mqtt");
const { WebSocketServer } = require("ws");

const MQTT_URL = process.env.MQTT_URL || "mqtt://localhost:1883";
const WS_PORT = process.env.WS_PORT || 8081;
const TOPICS = [
  "factory/machine1/temperature",
  "factory/machine1/vibration",
  "factory/machine1/energy",
  "factory/machine1/status",
  "factory/alerts",
  "factory/environment/humidity"
];

const mqttClient = mqtt.connect(MQTT_URL);
const wss = new WebSocketServer({ port: WS_PORT });

mqttClient.on("connect", () => {
  console.log("MQTT connected", MQTT_URL);
  mqttClient.subscribe(TOPICS, (err) => {
    if (err) console.error("Subscribe error", err);
  });
});

mqttClient.on("message", (topic, payload) => {
  const value = parsePayload(payload.toString());
  const msg = { topic, value, ts: Date.now() };
  broadcast(msg);
});

wss.on("connection", (ws) => {
  console.log("WebSocket client connected");
  ws.on("message", (data) => {
    // Optional: allow clients to publish back to MQTT
    try {
      const msg = JSON.parse(data.toString());
      if (msg?.topic && msg?.value !== undefined) {
        mqttClient.publish(msg.topic, JSON.stringify(msg.value));
      }
    } catch (e) {
      console.error("WS message parse error", e);
    }
  });
});

function broadcast(msg) {
  const data = JSON.stringify(msg);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(data);
    }
  });
}

function parsePayload(str) {
  try {
    const parsed = JSON.parse(str);
    return parsed;
  } catch {
    const num = Number(str);
    return Number.isNaN(num) ? str : num;
  }
}

console.log(`WebSocket bridge listening on ws://localhost:${WS_PORT}`);
