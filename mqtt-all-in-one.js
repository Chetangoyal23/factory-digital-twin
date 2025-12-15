const { spawn } = require("child_process");

function startProcess(name, script, delay = 0) {
    setTimeout(() => {
        console.log(`[${name}] Starting...`);
        const proc = spawn("node", [script], { stdio: "inherit", shell: true });

        proc.on("close", (code) => {
            console.log(`[${name}] Exited with code ${code}`);
        });
    }, delay);
}

console.log("Starting MQTT Ecosystem (Broker + Bridge + Publisher)...");

// 1. Start Broker
startProcess("BROKER", "mqtt-local-broker.js", 0);

// 2. Start Bridge (Needs broker)
startProcess("BRIDGE", "mqtt-ws-bridge.js", 2000);

// 3. Start Publisher (Needs broker)
startProcess("PUBLISHER", "mqtt-sample-publisher.js", 4000);

process.on("SIGINT", () => {
    console.log("Stopping all services...");
    process.exit();
});
