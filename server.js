const express = require('express');
const http = require('http');
const path = require('path');
const aedes = require('aedes')();
const net = require('net');
const { WebSocketServer } = require('ws');
const mqtt = require('mqtt');

// --- Configuration ---
const PORT = process.env.PORT || 8080;         // Web Server Port
const MQTT_INTERNAL_PORT = 1883;               // Internal MQTT Broker Port

// --- 1. Start MQTT Broker (Aedes) ---
const mqttServer = net.createServer(aedes.handle);
mqttServer.listen(MQTT_INTERNAL_PORT, '127.0.0.1', () => {
    console.log(`[Broker] Internal MQTT broker running on 127.0.0.1:${MQTT_INTERNAL_PORT}`);
});

// --- 2. Setup Express & HTTP Server ---
const app = express();
app.set('trust proxy', 1); // Trust Render's proxy
const server = http.createServer(app);

// Serve Angular Static Files
const distPath = path.join(__dirname, 'dist', 'fusion-angular-tailwind-starter', 'browser');
app.use(express.static(distPath));

// Fallback to index.html for Angular routing
app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

// --- 3. Setup WebSocket Bridge ---
// This handles the "Upgrade Required" confusion by correctly attaching to the HTTP server
const wss = new WebSocketServer({ server });

// Internal MQTT Client for the Bridge
// Note: We connect LOCALLY to our own Aedes broker
const bridgeClient = mqtt.connect(`mqtt://localhost:${MQTT_INTERNAL_PORT}`);

bridgeClient.on('connect', () => {
    console.log('[Bridge] Connected to internal MQTT broker');
    const TOPICS = [
        "factory/machine1/temperature",
        "factory/machine1/vibration",
        "factory/machine1/energy",
        "factory/machine1/status",
        "factory/alerts",
        "factory/environment/humidity"
    ];
    bridgeClient.subscribe(TOPICS);
});

bridgeClient.on('message', (topic, payload) => {
    // Broadcast MQTT messages to all WebSocket clients
    const msgStr = payload.toString();
    let value;
    try {
        value = JSON.parse(msgStr);
    } catch {
        value = Number(msgStr);
        if (Number.isNaN(value)) value = msgStr;
    }

    // Re-wrap message for frontend consumption
    const broadcastMsg = JSON.stringify({ topic, value, ts: Date.now() });

    wss.clients.forEach((client) => {
        if (client.readyState === 1) { // OPEN
            client.send(broadcastMsg);
        }
    });
});

// --- 4. Start Internal Publisher (The Data Generator) ---
function startPublisher() {
    console.log('[Publisher] Starting internal data generator...');
    const pubClient = mqtt.connect(`mqtt://localhost:${MQTT_INTERNAL_PORT}`);

    pubClient.on('connect', () => {
        console.log('[Publisher] Connected to internal broker');
        setInterval(() => {
            // Telemetry
            pubClient.publish("factory/machine1/temperature", (72 + Math.random() * 4).toFixed(1));
            pubClient.publish("factory/machine1/vibration", (2.5 + Math.random()).toFixed(2));
            pubClient.publish("factory/machine1/energy", String(Math.round(300 + Math.random() * 40)));
            pubClient.publish("factory/environment/humidity", (40 + Math.random() * 10).toFixed(1));

            // Status
            const statuses = ["Nominal", "Nominal", "Nominal", "Attention", "Critical"];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            pubClient.publish("factory/machine1/status", status);

        }, 2000);
    });
}

// --- Start Server ---
server.listen(PORT, () => {
    console.log(`[Server] Web Server running on port ${PORT}`);

    // Start the simulated data stream
    setTimeout(startPublisher, 2000);
});
