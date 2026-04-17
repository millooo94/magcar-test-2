import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainTopMenu } from './main-top-menu';

describe('MainTopMenu', () => {
  let component: MainTopMenu;
  let fixture: ComponentFixture<MainTopMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainTopMenu],
    }).compileComponents();

    fixture = TestBed.createComponent(MainTopMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
