import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkspaceScreen } from './workspace-screen';

describe('WorkspaceScreen', () => {
  let component: WorkspaceScreen;
  let fixture: ComponentFixture<WorkspaceScreen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkspaceScreen],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkspaceScreen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
