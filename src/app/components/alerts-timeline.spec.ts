import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AlertsTimelineComponent } from "./alerts-timeline";

describe("AlertsTimelineComponent", () => {
  let fixture: ComponentFixture<AlertsTimelineComponent>;
  let component: AlertsTimelineComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertsTimelineComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AlertsTimelineComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
