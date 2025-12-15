import { ComponentFixture, TestBed } from "@angular/core/testing";
import { MotorLoadChartComponent } from "./motor-load-chart";

describe("MotorLoadChartComponent", () => {
  let fixture: ComponentFixture<MotorLoadChartComponent>;
  let component: MotorLoadChartComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotorLoadChartComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MotorLoadChartComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
