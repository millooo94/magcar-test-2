import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarTopMenu } from './sidebar-top-menu';

describe('SidebarTopMenu', () => {
  let component: SidebarTopMenu;
  let fixture: ComponentFixture<SidebarTopMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarTopMenu],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarTopMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
