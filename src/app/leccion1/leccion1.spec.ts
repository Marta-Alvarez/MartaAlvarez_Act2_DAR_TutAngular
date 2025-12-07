import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leccion1 } from './leccion1';

describe('Leccion1', () => {
  let component: Leccion1;
  let fixture: ComponentFixture<Leccion1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leccion1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leccion1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
