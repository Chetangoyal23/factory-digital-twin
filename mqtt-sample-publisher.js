// Sample MQTT publisher to simulate factory telemetry
// Run: node mqtt-sample-publisher.js (after `npm install mqtt`)

const mqtt = require("mqtt");
const url = process.env.MQTT_URL || "mqtt://localhost:1883";
const client = mqtt.connect(url);

client.on("connect", () => {
  console.log("Sample publisher connected to", url);
  setInterval(() => publishTelemetry(), 2000);
  setInterval(() => publishAlert(), 7000);
});

client.on("error", (err) => {
  console.error("MQTT connection error:", err.message);
});

function publishTelemetry() {
  send("factory/machine1/temperature", +(72 + Math.random() * 4).toFixed(1));
  send("factory/machine1/vibration", +(2.5 + Math.random()).toFixed(2));
  send("factory/machine1/energy", Math.round(300 + Math.random() * 40));
  send("factory/machine1/status", "nominal");
  send("factory/environment/humidity", +(40 + Math.random() * 10).toFixed(1));
}

function publishAlert() {
  const severities = ["Critical", "Medium", "Low"];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const alert = {
    severity,
    machine: "Motor M-08",
    reason: "Threshold exceeded",
    value: +(2 + Math.random() * 4).toFixed(2)
  };
  send("factory/alerts", alert);
}

function send(topic, value) {
  const payload = typeof value === "string" ? value : JSON.stringify(value);
  client.publish(topic, payload, {}, (err) => {
    if (err) {
      console.error("Publish error", topic, err.message);
    } else {
      console.log("Published", topic, payload);
    }
  });
}
