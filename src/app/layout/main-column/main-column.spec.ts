import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainColumn } from './main-column';

describe('MainColumn', () => {
  let component: MainColumn;
  let fixture: ComponentFixture<MainColumn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainColumn],
    }).compileComponents();

    fixture = TestBed.createComponent(MainColumn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
