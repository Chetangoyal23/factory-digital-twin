import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { MaintenancePageComponent } from "./maintenance-page";
import { LiveDataService } from "../services/live-data.service";

class LiveDataServiceStub {
  latestFor(topic: string) {
    return of({ topic, value: 0, ts: Date.now() });
  }
}

describe("MaintenancePageComponent", () => {
  let fixture: ComponentFixture<MaintenancePageComponent>;
  let component: MaintenancePageComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenancePageComponent],
      providers: [{ provide: LiveDataService, useClass: LiveDataServiceStub }]
    }).compileComponents();

    fixture = TestBed.createComponent(MaintenancePageComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
