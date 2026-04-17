import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainContentHeader } from './main-content-header';

describe('MainContentHeader', () => {
  let component: MainContentHeader;
  let fixture: ComponentFixture<MainContentHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainContentHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(MainContentHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
