import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectCreate } from './object-create';

describe('ObjectCreate', () => {
  let component: ObjectCreate;
  let fixture: ComponentFixture<ObjectCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjectCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
