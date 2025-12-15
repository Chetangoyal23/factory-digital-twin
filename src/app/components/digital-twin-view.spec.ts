import { ComponentFixture, TestBed } from "@angular/core/testing";
import { DigitalTwinViewComponent } from "./digital-twin-view";

describe("DigitalTwinViewComponent", () => {
  let fixture: ComponentFixture<DigitalTwinViewComponent>;
  let component: DigitalTwinViewComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigitalTwinViewComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DigitalTwinViewComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
