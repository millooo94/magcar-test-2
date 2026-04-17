import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnicaPanel } from './tecnica-panel';

describe('TecnicaPanel', () => {
  let component: TecnicaPanel;
  let fixture: ComponentFixture<TecnicaPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnicaPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(TecnicaPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
