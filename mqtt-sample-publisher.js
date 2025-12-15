const mqtt = require('mqtt');

// --- Configuration ---
// Connect to Public Broker (Cloud)
const BROKER_URL = 'mqtt://broker.hivemq.com:1883';
const TOPIC_PREFIX = 'rani00445/'; // Unique prefix

console.log(`[Publisher] Connecting to ${BROKER_URL}...`);

const client = mqtt.connect(BROKER_URL, {
  clientId: 'publisher-' + Math.random().toString(16).substr(2, 8)
});

client.on('connect', () => {
  console.log('[Publisher] Connected! Starting simulated data stream...');

  // Publish loop - Telemetry
  setInterval(() => {
    publishTelemetry();
  }, 2000);

  // Publish loop - Alerts
  setInterval(() => {
    publishAlert();
  }, 7000);
});

client.on('error', (err) => {
  console.error('[Publisher] Error:', err);
});

function publishTelemetry() {
  const temp = (72 + Math.random() * 4).toFixed(1);
  const vibration = (2.5 + Math.random()).toFixed(2);
  const energy = Math.round(300 + Math.random() * 40);
  const humidity = (40 + Math.random() * 10).toFixed(1);

  // Status (Weighted Random)
  const statuses = ["Nominal", "Nominal", "Nominal", "Attention", "Critical"];
  const status = statuses[Math.floor(Math.random() * statuses.length)];

  send("factory/machine1/temperature", temp);
  send("factory/machine1/vibration", vibration);
  send("factory/machine1/energy", energy);
  send("factory/environment/humidity", humidity);
  send("factory/machine1/status", status);

  console.log(`[Data] T:${temp} V:${vibration} E:${energy} S:${status}`);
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
  // Prepend prefix to topic
  const fullTopic = `${TOPIC_PREFIX}${topic}`;
  const payload = typeof value === "string" ? value : JSON.stringify(value);

  client.publish(fullTopic, payload);
}
