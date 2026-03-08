import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectEdit } from './object-edit';

describe('ObjectEdit', () => {
  let component: ObjectEdit;
  let fixture: ComponentFixture<ObjectEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjectEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
