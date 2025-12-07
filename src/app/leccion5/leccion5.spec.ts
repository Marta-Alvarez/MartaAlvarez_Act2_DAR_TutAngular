import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leccion5 } from './leccion5';

describe('Leccion5', () => {
  let component: Leccion5;
  let fixture: ComponentFixture<Leccion5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leccion5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leccion5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
