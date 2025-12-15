import { Injectable, NgZone } from "@angular/core";
import { BehaviorSubject, Observable, Subject, filter, map, scan, shareReplay, startWith } from "rxjs";

export interface LiveMessage {
  topic: string;
  value: number | string | boolean | Record<string, unknown>;
  ts: number;
}

@Injectable({ providedIn: "root" })
export class LiveDataService {
  private status$ = new BehaviorSubject<"connected" | "disconnected">("connected"); // Always 'connected' in demo mode
  private messageSubject = new Subject<LiveMessage>();

  public messages$ = this.messageSubject.asObservable();
  public connectionStatus$ = this.status$.asObservable();

  constructor(private zone: NgZone) {
    // Start Client-Side Simulation (Demo Mode)
    this.startSimulation();
  }

  /**
   * Generates fake factory data directly in the browser.
   * This allows the app to be hosted anywhere (Vercel/Netlify) without a backend server.
   */
  private startSimulation() {
    console.log("[LiveData] Starting client-side simulation...");

    // 1. High Frequency Telemetry (2s)
    setInterval(() => {
      this.emit("factory/machine1/temperature", (72 + Math.random() * 4).toFixed(1));
      this.emit("factory/machine1/vibration", (2.5 + Math.random()).toFixed(2));
      this.emit("factory/machine1/energy", Math.round(300 + Math.random() * 40));
      this.emit("factory/environment/humidity", (40 + Math.random() * 10).toFixed(1));

      // Status Logic
      const rand = Math.random();
      let status = "Nominal";
      if (rand > 0.9) status = "Critical";
      else if (rand > 0.7) status = "Attention";

      this.emit("factory/machine1/status", status);
    }, 2000);

    // 2. Low Frequency Alerts (7s)
    setInterval(() => {
      const severities = ["Critical", "Medium", "Low"];
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const alert = {
        severity,
        machine: "Motor M-08",
        reason: "Threshold exceeded",
        value: +(2 + Math.random() * 4).toFixed(2)
      };
      this.emit("factory/alerts", alert);
    }, 7000);
  }

  private emit(topic: string, rawValue: any) {
    const value = this.parseValue(rawValue);
    this.zone.run(() => {
      this.messageSubject.next({
        topic,
        value,
        ts: Date.now()
      });
    });
  }

  private parseValue(val: any): any {
    if (typeof val === "string") {
      try {
        return JSON.parse(val);
      } catch {
        const num = Number(val);
        return Number.isNaN(num) ? val : num;
      }
    }
    return val;
  }

  latestFor(topic: string): Observable<LiveMessage | null> {
    return this.messages$.pipe(
      filter((msg) => msg.topic === topic),
      startWith(null),
      shareReplay(1)
    );
  }

  latestNumeric(topics: string[]): Observable<Record<string, number | null>> {
    const streams = topics.map((t) =>
      this.latestFor(t).pipe(map((msg) => (typeof msg?.value === "number" ? (msg?.value as number) : null)))
    );
    // Use combineLatest but we need initial values to prevent waiting for all
    return this.messages$.pipe(
      filter(msg => topics.includes(msg.topic)),
      scan((acc, msg) => ({ ...acc, [msg.topic]: typeof msg.value === 'number' ? msg.value : null }), {} as Record<string, number | null>),
      startWith({})
    );
  }
}
