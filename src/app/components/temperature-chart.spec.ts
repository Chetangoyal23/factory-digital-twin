import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TemperatureChartComponent } from "./temperature-chart";

describe("TemperatureChartComponent", () => {
  let fixture: ComponentFixture<TemperatureChartComponent>;
  let component: TemperatureChartComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureChartComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TemperatureChartComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
