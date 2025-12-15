import { ComponentFixture, TestBed } from "@angular/core/testing";
import { EnergyOptimizationComponent } from "./energy-optimization";

describe("EnergyOptimizationComponent", () => {
  let fixture: ComponentFixture<EnergyOptimizationComponent>;
  let component: EnergyOptimizationComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnergyOptimizationComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EnergyOptimizationComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
