import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentiPanel } from './documenti-panel';

describe('DocumentiPanel', () => {
  let component: DocumentiPanel;
  let fixture: ComponentFixture<DocumentiPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentiPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(DocumentiPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
