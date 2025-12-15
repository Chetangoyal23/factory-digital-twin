import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, Subject, catchError, combineLatest, filter, map, of, retry, share, shareReplay, startWith, tap } from "rxjs";
import { webSocket, WebSocketSubject } from "rxjs/webSocket";

export interface LiveMessage {
  topic: string;
  value: number | string | boolean | Record<string, unknown>;
  ts: number;
  meta?: Record<string, unknown>;
}

@Injectable({ providedIn: "root" })
export class LiveDataService {
  private get url(): string {
    if (typeof window === "undefined") return "ws://localhost:8081";
    const loc = window.location;
    if (loc.hostname === "localhost" || loc.hostname === "127.0.0.1") {
      return "ws://localhost:8081";
    }
    // Production: Assumes the WebSocket bridge is served from the same origin (or behind the same load balancer)
    // Render typically handles SSL termination, so we use wss:// if we are on https://
    const protocol = loc.protocol === "https:" ? "wss:" : "ws:";
    return `${protocol}//${loc.host}`;
  }
  private socket$: WebSocketSubject<any> | null = null;
  private status$ = new BehaviorSubject<"connected" | "disconnected">("disconnected");

  /**
   * Raw message stream from the WebSocket.
   */
  messages$: Observable<LiveMessage> = this.connect().pipe(
    retry({ delay: 2000 }),
    share()
  );

  /**
   * Derived helper: latest message for a single topic.
   */
  latestFor(topic: string): Observable<LiveMessage | null> {
    return this.messages$.pipe(
      filter((msg) => msg?.topic === topic),
      startWith(null),
      shareReplay(1)
    );
  }

  /**
   * Derived helper: combine latest numeric values for multiple topics.
   */
  latestNumeric(topics: string[]): Observable<Record<string, number | null>> {
    const streams = topics.map((t) =>
      this.latestFor(t).pipe(map((msg) => (typeof msg?.value === "number" ? (msg?.value as number) : null)))
    );
    return combineLatest(streams).pipe(
      map((vals) => {
        const result: Record<string, number | null> = {};
        topics.forEach((t, i) => (result[t] = vals[i]));
        return result;
      })
    );
  }

  /**
   * Connection status observable.
   */
  connectionStatus$ = this.status$.asObservable();

  /**
   * Send a message upstream if needed (e.g., acknowledgements).
   */
  send(msg: any) {
    this.socket$?.next(msg);
  }

  private connect(): Observable<LiveMessage> {
    if (!this.socket$ || this.socket$.closed) {
      this.socket$ = webSocket<LiveMessage>({
        url: this.url,
        deserializer: (e) => JSON.parse(e.data),
        serializer: (v) => JSON.stringify(v),
        openObserver: { next: () => this.status$.next("connected") },
        closeObserver: { next: () => this.status$.next("disconnected") }
      });
    }
    return this.socket$.pipe(
      catchError(() => {
        this.status$.next("disconnected");
        return of();
      })
    ) as unknown as Observable<LiveMessage>;
  }
}
