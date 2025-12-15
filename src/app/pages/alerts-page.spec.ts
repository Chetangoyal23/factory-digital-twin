import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { AlertsPageComponent } from "./alerts-page";
import { LiveDataService } from "../services/live-data.service";

class LiveDataServiceStub {
  messages$ = of({ topic: "factory/alerts", value: {}, ts: Date.now(), meta: {} });
}

describe("AlertsPageComponent", () => {
  let fixture: ComponentFixture<AlertsPageComponent>;
  let component: AlertsPageComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertsPageComponent],
      providers: [{ provide: LiveDataService, useClass: LiveDataServiceStub }]
    }).compileComponents();

    fixture = TestBed.createComponent(AlertsPageComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
