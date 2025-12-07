import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leccion3 } from './leccion3';

describe('Leccion3', () => {
  let component: Leccion3;
  let fixture: ComponentFixture<Leccion3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leccion3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Leccion3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
