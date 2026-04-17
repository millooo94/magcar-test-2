import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperativitaPanel } from './operativita-panel';

describe('OperativitaPanel', () => {
  let component: OperativitaPanel;
  let fixture: ComponentFixture<OperativitaPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OperativitaPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(OperativitaPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
