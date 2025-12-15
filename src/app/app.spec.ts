import { TestBed, fakeAsync, waitForAsync, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    }).compileComponents();
  }));

  it('should create the app', fakeAsync(() => {
    const fixture = TestBed.createComponent(App);
    tick();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  }));

  it('should render title', fakeAsync(() => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    tick();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Factory Digital Twin');
  }));
});
