import { Injectable, NgZone } from "@angular/core";
import { BehaviorSubject, Observable, Subject, filter, map, scan, shareReplay, startWith } from "rxjs";
import mqtt from "mqtt";

export interface LiveMessage {
  topic: string;
  value: number | string | boolean | Record<string, unknown>;
  ts: number;
}

@Injectable({ providedIn: "root" })
export class LiveDataService {
  private client: mqtt.MqttClient | null = null;
  private status$ = new BehaviorSubject<"connected" | "disconnected">("disconnected");
  private messageSubject = new Subject<LiveMessage>();

  public messages$ = this.messageSubject.asObservable();
  public connectionStatus$ = this.status$.asObservable();

  private readonly BROKER_URL = "wss://broker.hivemq.com:8000/mqtt";
  private readonly TOPIC_PREFIX = "rani00445/factory";

  constructor(private zone: NgZone) {
    if (typeof window !== "undefined") {
      this.connect();
    }
  }

  private connect() {
    console.log("Connecting to Public MQTT Broker:", this.BROKER_URL);

    this.client = mqtt.connect(this.BROKER_URL, {
      clientId: 'webapp-' + Math.random().toString(16).substr(2, 8),
      keepalive: 60,
      protocolId: 'MQTT',
      protocolVersion: 4,
      clean: true,
      reconnectPeriod: 1000,
      connectTimeout: 30 * 1000,
    });

    this.client.on("connect", () => {
      console.log("MQTT Connected!");
      this.zone.run(() => this.status$.next("connected"));

      // Subscribe to all factory topics
      this.client?.subscribe(`${this.TOPIC_PREFIX}/#`, (err) => {
        if (err) console.error("Subscribe error:", err);
      });
    });

    this.client.on("error", (err) => {
      console.error("MQTT Error:", err);
      this.zone.run(() => this.status$.next("disconnected"));
    });

    this.client.on("offline", () => {
      this.zone.run(() => this.status$.next("disconnected"));
    });

    this.client.on("message", (topic, payload) => {
      const msgStr = payload.toString();
      let value: any;
      try {
        value = JSON.parse(msgStr);
      } catch {
        value = Number(msgStr);
        if (Number.isNaN(value)) value = msgStr;
      }

      // Remove prefix for internal consumption if desired, or keep as is.
      // We keep strictly matching topic paths for simplicity.
      // Convert 'rani00445/factory/machine1/temp' -> 'factory/machine1/temp' ? 
      // Actually, let's standardise on the full topic or strip the user prefix.
      // For compatibility with existing components, we strip the prefix 'rani00445/' 
      // so components listening for 'factory/...' still work.
      const internalTopic = topic.replace('rani00445/', '');

      this.zone.run(() => {
        this.messageSubject.next({
          topic: internalTopic,
          value,
          ts: Date.now()
        });
      });
    });
  }

  latestFor(topic: string): Observable<LiveMessage | null> {
    return this.messages$.pipe(
      filter((msg) => msg.topic === topic),
      startWith(null),
      shareReplay(1)
    );
  }
}
