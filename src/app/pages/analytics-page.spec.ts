import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { AnalyticsPageComponent } from "./analytics-page";
import { LiveDataService } from "../services/live-data.service";

class LiveDataServiceStub {
  messages$ = of({ topic: "factory/alerts", value: {}, ts: Date.now(), meta: {} });
  latestFor(topic: string) {
    return of({ topic, value: 0, ts: Date.now() });
  }
}

describe("AnalyticsPageComponent", () => {
  let fixture: ComponentFixture<AnalyticsPageComponent>;
  let component: AnalyticsPageComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsPageComponent],
      providers: [{ provide: LiveDataService, useClass: LiveDataServiceStub }]
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsPageComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
