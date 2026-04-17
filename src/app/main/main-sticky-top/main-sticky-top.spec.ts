import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainStickyTop } from './main-sticky-top';

describe('MainStickyTop', () => {
  let component: MainStickyTop;
  let fixture: ComponentFixture<MainStickyTop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainStickyTop],
    }).compileComponents();

    fixture = TestBed.createComponent(MainStickyTop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
