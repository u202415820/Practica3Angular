import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPreservationItem } from './new-preservation-item';

describe('NewPreservationItem', () => {
  let component: NewPreservationItem;
  let fixture: ComponentFixture<NewPreservationItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewPreservationItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewPreservationItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
